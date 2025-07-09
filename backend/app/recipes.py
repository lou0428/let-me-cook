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

    # do we want to filter by cooking time too?

    # get the ingredients from the users pantry
    user_id = request.user_id
    
    cur, conn = db_util.request_curcon()
    try:
        cur.execute('''
            SELECT item_id FROM pantry WHERE user_id = ?
        ''', (user_id,))
        pantry_items = [item[0] for item in cur.fetchall()]

        results = search_util.search_recipes_by_ingredients(pantry_items)

        recipes = []
        for recipe_id, missing_count in results:
            cur.execute('''
                SELECT id, cuisine, calories, difficulty, cookware_count FROM recipes WHERE id = ?
            ''', (recipe_id,))
            recipe = cur.fetchone()
            if recipe:
                recipes.append({
                    'id': recipe_id,
                    'name': recipe_id,
                    'cuisine': recipe[1],
                    'calories': recipe[2],
                    'difficulty': recipe[3],
                    'cookware_count': recipe[4],
                    'missing_ingredients_count': missing_count
                })

        # Fine tune for additional filteres (results only contains recipes that match the pantry items)
        # if cuisine:
        #     recipes = [r for r in recipes if r['cuisine'] == cuisine]
        # if min_calories is not None:
        #     recipes = [r for r in recipes if r['calories'] >= min_calories]
        # if max_calories is not None:
        #     recipes = [r for r in recipes if r['calories'] <= max_calories]
        # if difficulty:
        #     recipes = [r for r in recipes if r['difficulty'] == difficulty]
        # if min_cookware is not None:
        #     recipes = [r for r in recipes if r['cookware_count'] >= min_cookware]
        # if max_cookware is not None:
        #     recipes = [r for r in recipes if r['cookware_count'] <= max_cookware]

        # use a score based system, initialise every recipe with a score of 0
        for recipe in recipes:
            recipe['score'] = 0
        
        # Apply filters and adjust scores
        if cuisine:
            recipes = [r for r in recipes if r['cuisine'] != cuisine]
            for r in recipes:
                r['score'] += 1
        
        if min_calories is not None:
            recipes = [r for r in recipes if r['calories'] >= min_calories]
            for r in recipes:
                # use tanh to adjust the score based on calories (with more penalty for further away from the min_calories)
                r['score'] += (1 - (r['calories'] - min_calories) / 1000) ** 2
        if max_calories is not None:
            recipes = [r for r in recipes if r['calories'] <= max_calories]
            for r in recipes:
                # use tanh to adjust the score based on calories (with more penalty for further away from the max_calories)
                r['score'] += (1 - (max_calories - r['calories']) / 1000) ** 2
        if difficulty:
            recipes = [r for r in recipes if r['difficulty'] != difficulty]
            for r in recipes:
                r['score'] += difficulty_distance(r['difficulty'], difficulty) * 2
        if min_cookware is not None:
            recipes = [r for r in recipes if r['cookware_count'] >= min_cookware]
            for r in recipes:
                # use tanh to adjust the score based on cookware count (with more penalty for further away from the min_cookware)
                r['score'] += (1 - (r['cookware_count'] - min_cookware) / 10) ** 2
        if max_cookware is not None:
            recipes = [r for r in recipes if r['cookware_count'] <= max_cookware]
            for r in recipes:
                # use tanh to adjust the score based on cookware count (with more penalty for further away from the max_cookware)
                r['score'] += (1 - (max_cookware - r['cookware_count']) / 10) ** 2
        
        # Perform fuzzy search on recipe names if name is provided
        if name:
            pass

        # remove any recipes whos scores are above a certain threshold
        recipes = [r for r in recipes if r['score'] < 1.5]

        if recipes:
            return jsonify(recipes), 200
        else:
            return jsonify({'message': 'No recipes found matching the criteria'}), 404

    except Exception as e:
        print(f"Error retrieving pantry items: {e}")
        return jsonify({'error': 'Failed to retrieve pantry items'}), 500
    finally:
        db_util.retire_cursor(conn, cur)