from flask import Blueprint, jsonify, request, redirect, make_response
from middleware import verify_session_token
import search_util
import db_util
# import fuzzywuzzy

recipes = Blueprint('recipes', __name__)

def difficulty_distance(difficulty1, difficulty2):
    """Calculate the distance between two difficulties."""
    difficulties = ['easy', 'medium', 'hard']
    return abs(difficulties.index(difficulty1) - difficulties.index(difficulty2))


@recipes.route('/search', methods=['GET'])
@verify_session_token()
def search_recipes():
    cuisine = request.args.get('cuisine')
    min_calories = request.args.get('min_calories', type=int)
    max_calories = request.args.get('max_calories', type=int)
    difficulty = request.args.get('difficulty')
    min_cookware = request.args.get('min_cookware', type=int)
    max_cookware = request.args.get('max_cookware', type=int)
    name = request.args.get('name')
    max_responses = request.args.get('max_responses', default=20, type=int)
    page = request.args.get('page', default=1, type=int)

    # do we want to filter by cooking time too?

    # get the ingredients from the users pantry
    user_id = request.user_id
    
    conn, cur = db_util.request_curcon()
    try:
        cur.execute('''
            SELECT item_id FROM pantry WHERE user_id = ?
        ''', (user_id,))
        pantry_items = [item[0] for item in cur.fetchall()]

        results = search_util.search_recipes_by_ingredients(pantry_items)

        recipes = []
        for recipe_id, missing_count in results:
            cur.execute('''
                SELECT recipe_id, cuisine, difficulty, cookware_count, estimated_time, image_url FROM recipe_analysis WHERE recipe_id = ?
            ''', (recipe_id,))
            recipe = cur.fetchone()
            if recipe:
                recipes.append({
                    'id': recipe_id,
                    'name': recipe_id,
                    'cuisine': recipe[1],
                    'calories': 'N/A',
                    'difficulty': recipe[2],
                    'cookware_count': int(recipe[3]),
                    'time': int(recipe[4]),
                    'missing_ingredients_count': int(missing_count),
                    'image_url': recipe[5]
                })
            else:
                recipes.append({
                    'id': recipe_id,
                    'name': recipe_id,
                    'cuisine': 'N/A',
                    'calories': 'N/A',
                    'difficulty': 'N/A',
                    'cookware_count': 0,
                    'time': 0,
                    'missing_ingredients_count': int(missing_count),
                    'image_url': "https://placehold.co/600x400.png?text=Recipe+Image"
                })

        # only return the top max_responses recipes offset by page
        if max_responses:
            recipes = recipes[(page - 1) * max_responses: page * max_responses]
        
        # return recipes
        if not recipes:
            return jsonify({'message': 'No recipes found matching the pantry items'}), 404
        else:
            return jsonify(recipes), 200

    except Exception as e:
        print(f"Error retrieving pantry items: {e}")
        return jsonify({'error': 'Failed to search recipes'}), 500
    finally:
        db_util.retire_cursor(conn, cur)


@recipes.route('/<recipe_id>', methods=['GET'])
@verify_session_token()
def get_recipe(recipe_id):
    """Get a recipe by its ID."""
    conn, cur = db_util.request_curcon()

    try:
        print(recipe_id)
        cur.execute('''
            SELECT recipe_id, cuisine, difficulty, cookware_count, estimated_time, ingredients, instructions, description, image_url
            FROM recipe_analysis WHERE recipe_id LIKE ?
        ''', (recipe_id.strip() + '%',))
        recipe = cur.fetchone()

        if not recipe:
            return jsonify({'error': 'Recipe not found'}), 404

        return jsonify({
            'id': recipe[0],
            'cuisine': recipe[1],
            'difficulty': recipe[2],
            'cookware_count': int(recipe[3]),
            'time': int(recipe[4]),
            'ingredients': recipe[5].split('\n') if recipe[5] else [],
            'instructions': recipe[6].split('\n') if recipe[6] else [],
            'description': recipe[7],
            'image_url': recipe[8]
        }), 200

    except Exception as e:
        print(f"Error retrieving recipe: {e}")
        return jsonify({'error': 'Failed to retrieve recipe'}), 500
    finally:
        db_util.retire_cursor(conn, cur)




@recipes.route('/<recipe_id>/cooked', methods=['POST'])
@verify_session_token()
def mark_recipe_cooked(recipe_id):
    """Mark a recipe as cooked by the user."""
    user_id = request.user_id
    conn, cur = db_util.request_curcon()

    try:
        cur.execute('''
            INSERT INTO cooked_recipes (user_id, recipe_id) VALUES (?, ?)
        ''', (user_id, recipe_id))
        conn.commit()
        return jsonify({'message': 'Recipe marked as cooked'}), 200
    except Exception as e:
        print(f"Error marking recipe as cooked: {e}")
        return jsonify({'error': 'Failed to mark recipe as cooked'}), 500
    finally:
        db_util.retire_cursor(conn, cur)



@recipes.route('/recent', methods=['GET'])
@verify_session_token()
def get_recently_cooked_recipes():
    """Get the most recently cooked recipes by the user."""
    user_id = request.user_id
    conn, cur = db_util.request_curcon()

    try:
        # get recipe info from recipe_analysis table using ids collected from cooked_recipes ordered by cooked_at
        cur.execute('''
            SELECT recipe_analysis.recipe_id, recipe_analysis.cuisine, recipe_analysis.difficulty, 
                   recipe_analysis.cookware_count, recipe_analysis.estimated_time, 
                   cooked_recipes.cooked_at, recipe_analysis.image_url
            FROM cooked_recipes
            JOIN recipe_analysis ON cooked_recipes.recipe_id = recipe_analysis.recipe_id
            WHERE cooked_recipes.user_id = ?
            ORDER BY cooked_recipes.cooked_at DESC
            LIMIT 10
        ''', (user_id,))
        recipes = cur.fetchall()

        if not recipes:
            return jsonify({'message': 'No recently cooked recipes found'}), 404
        
        result = []
        for recipe in recipes:
            result.append({
                'id': recipe[0],
                'cuisine': recipe[1],
                'difficulty': recipe[2],
                'cookware_count': int(recipe[3]),
                'time': int(recipe[4]),
                'cooked_at': recipe[5],
                'image_url': recipe[6]
            })
        return jsonify(result), 200
    except Exception as e:
        print(f"Error retrieving recently cooked recipes: {e}")
        return jsonify({'error': 'Failed to retrieve recently cooked recipes'}), 500
    finally:
        db_util.retire_cursor(conn, cur)