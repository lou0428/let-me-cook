import sqlite3
from scipy import sparse
import numpy as np

# Connect to the SQLite database (or create it if it doesn't exist)
conn = sqlite3.connect('recipes.db')
cursor = conn.cursor()

# Load the columns into csr_matrix
def load_columns():
    # get everything from ingredients except the id
    cursor.execute('SELECT * FROM ingredients')
    rows = cursor.fetchall()
    
    # Filter out recipes with no ingredients and build columns
    filtered_rows = []
    filtered_recipe_ids = []
    
    for row in rows:
        ingredient_data = row[1:]  # Exclude the recipe ID
        # Check if the recipe has any ingredients (any non-zero values)
        if any(int(value) != 0 for value in ingredient_data):
            # convert the values to boolean (1 for presence, 0 for absence)
            processed_row = [1 if int(value) != 0 else 0 for value in ingredient_data]
            filtered_rows.append(processed_row)
            filtered_recipe_ids.append(row[0])  # Keep track of recipe ID
    
    print(f"Filtered out {len(rows) - len(filtered_rows)} recipes with no ingredients")
    print(f"Loaded {len(filtered_rows)} recipes with ingredients")

    # Create a sparse matrix from the filtered columns
    sparse_matrix = sparse.csr_matrix(np.array(filtered_rows, dtype=np.int8))
    return sparse_matrix, filtered_recipe_ids

# Load the ingredient map from the database
def load_recipe_map(filtered_recipe_ids):
    # Create recipe map from the filtered recipe IDs
    recipe_map = {recipe_id: idx for idx, recipe_id in enumerate(filtered_recipe_ids)}
    return recipe_map

def load_ingredients_map():
    with open('ingredients.txt', 'r', encoding='utf-8') as file:
        ingredients = [line.strip() for line in file if line.strip()]
    ingredient_map = {ingredient: idx for idx, ingredient in enumerate(ingredients)}
    return ingredient_map

columns, filtered_recipe_ids = load_columns()
recipe_map = load_recipe_map(filtered_recipe_ids)
ingredient_map = load_ingredients_map()

def ingredient_to_index(ingredient):
    """Convert an ingredient to its index in the ingredient map."""
    return ingredient_map.get(ingredient, -1)

def recipe_to_index(recipe_id):
    """Convert a recipe ID to its index in the recipe map."""
    return recipe_map.get(recipe_id, -1)


def search_recipes_by_ingredients(ingredients):
    # create the array of ingredients with 1s in the correct places and 0s elsewhere
    ingredients_array = [1] * len(ingredient_map)
    for ingredient in ingredients:
        index = ingredient_to_index(ingredient)
        if index != -1:
            ingredients_array[index] = 0
        else:
            print(f"Warning: Ingredient '{ingredient}' not found in ingredient map.")
    
    # convert the ingredients_array to a sparse matrix
    # ingredients_sparse = sparse.csr_matrix(np.array(ingredients_array)[np.newaxis, :])
    missing_mask = np.array(ingredients_array, dtype=np.int8)

    # print the shapes of the matrices for debugging
    # print(f"Ingredients sparse matrix shape: {ingredients_sparse.T.shape}")
    print(f"Columns sparse matrix shape: {columns.shape}")

    # print(ingredients_sparse)
    # print(missing_mask)

    # perform matrix multiplication to get the missing ingredients from each recipe
    # missing_ingredients = columns.multiply(ingredients_sparse).toarray()
    missing_ingredients = columns.multiply(missing_mask).toarray()

    # save to text file
    # with open('missing_ingredients.txt', 'w', encoding='utf-8') as file:
    #     for recipe_id, missing_count in zip(recipe_map.keys(), missing_ingredients):
    #         file.write(f"{recipe_id}: {missing_count}\n")

    missing_ingredients = missing_ingredients.sum(axis=1)  # Convert to 1D array

    # create a map of recipe IDs and their missing ingredients
    missing_recipes = zip(recipe_map.keys(), missing_ingredients)

    # order missing recipes by missing ingredients ASC
    missing_recipes = sorted(missing_recipes, key=lambda x: x[1])

    # return missing recipes and number of missing ingredients
    # for missing_count < 3
    matching_recipes = [(recipe_id, missing_count) for recipe_id, missing_count in missing_recipes if missing_count < 3]

    return matching_recipes