from flask import Blueprint, jsonify, request, redirect, make_response
from middleware import verify_session_token
import search_util
import db_util

recipes = Blueprint('recipes', __name__)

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
                SELECT name, cuisine, calories, difficulty, cookware_count FROM recipes WHERE id = ?
            ''', (recipe_id,))
            recipe = cur.fetchone()
            if recipe:
                recipes.append({
                    'id': recipe_id,
                    'name': recipe[0],
                    'cuisine': recipe[1],
                    'calories': recipe[2],
                    'difficulty': recipe[3],
                    'cookware_count': recipe[4],
                    'missing_ingredients_count': missing_count
                })

        # Fine tune for additional filteres (results only contains recipes that match the pantry items)
        if cuisine:
            recipes = [r for r in recipes if r['cuisine'] == cuisine]
        if min_calories is not None:
            recipes = [r for r in recipes if r['calories'] >= min_calories]
        if max_calories is not None:
            recipes = [r for r in recipes if r['calories'] <= max_calories]
        if difficulty:
            recipes = [r for r in recipes if r['difficulty'] == difficulty]
        if min_cookware is not None:
            recipes = [r for r in recipes if r['cookware_count'] >= min_cookware]
        if max_cookware is not None:
            recipes = [r for r in recipes if r['cookware_count'] <= max_cookware]
        
        # Perform fuzzy search on recipe names if name is provided
        if name:
            pass

        if recipes:
            return jsonify(recipes), 200
        else:
            return jsonify({'message': 'No recipes found matching the criteria'}), 404

    except Exception as e:
        print(f"Error retrieving pantry items: {e}")
        return jsonify({'error': 'Failed to retrieve pantry items'}), 500
    finally:
        db_util.retire_cursor(conn, cur)