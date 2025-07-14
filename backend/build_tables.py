import db_util
import sqlite3

conn, cur = db_util.request_curcon()

# Create the tables if they do not exist
cur.execute('''
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);''')

conn.commit()

cur.execute('''
CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    session_token VARCHAR(255) NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);''')

conn.commit()

cur.execute('''
CREATE TABLE IF NOT EXISTS appliances (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL UNIQUE,
    type VARCHAR(255) NOT NULL
);''')

conn.commit()

cur.execute('''
CREATE TABLE IF NOT EXISTS user_appliances_mtm (
    user_id INTEGER NOT NULL,
    appliance_id INTEGER NOT NULL,
    PRIMARY KEY (user_id, appliance_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (appliance_id) REFERENCES appliances(id) ON DELETE CASCADE
);''')

conn.commit()

# populate appliances with initial data
appliances = [
    ('Refrigerator', 'Cooling'),
    ('Oven', 'Heating'),
    ('Air Fryer', 'Cooking'),
    ('Microwave', 'Heating'),
    ('Dishwasher', 'Cleaning'),
    ('Stove', 'Cooking'),
    ('Toaster', 'Heating'),
    ('Blender', 'Mixing'),
    ('Coffee Maker', 'Brewing')
]
for appliance in appliances:
    cur.execute('''
    INSERT OR IGNORE INTO appliances (name, type)
    VALUES (?, ?)
    ''', appliance)
conn.commit()


# supermarket
cur.execute('''
CREATE TABLE IF NOT EXISTS supermarket (
    name VARCHAR(255) NOT NULL UNIQUE PRIMARY KEY,
    category VARCHAR(255) NOT NULL
);''')

conn.commit()

# populate supermarket with initial data
# supermarket_items = [
#     ('Apples', 'Fruits'),
#     ('Bananas', 'Fruits'),
#     ('Carrots', 'Vegetables'),
#     ('Broccoli', 'Vegetables'),
#     ('Chicken Breast', 'Meat'),
#     ('Ground Beef', 'Meat'),
#     ('Salmon', 'Fish'),
#     ('Eggs', 'Dairy'),
#     ('Milk', 'Dairy'),
#     ('Cheese', 'Dairy'),
#     ('Bread', 'Bakery'),
#     ('Rice', 'Grains'),
#     ('Pasta', 'Grains'),
#     ('Olive Oil', 'Condiments'),
#     ('Salt', 'Condiments'),
#     ('Pepper', 'Condiments')
# ]

supermarket_items = []

with open('classified_foods.txt', 'r') as file:
    lines = file.readlines()
    for line in lines:
        if line.strip():  # Check if the line is not empty
            item, category, _ = line.strip().split('\t')
            supermarket_items.append((item.strip(), category.strip()))

for item in supermarket_items:
    cur.execute('''
    INSERT OR IGNORE INTO supermarket (name, category)
    VALUES (?, ?)
    ''', item)
conn.commit()


# Pantry
cur.execute('''
CREATE TABLE IF NOT EXISTS pantry (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    item_id VARCHAR(255) NOT NULL,
    quantity INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES supermarket(name) ON DELETE CASCADE
);''')

conn.commit()


# load recipe analysis data from the recipe_analysis table in recipe_analysis.db file
cur.execute('''
CREATE TABLE IF NOT EXISTS recipe_analysis (
    recipe_id TEXT PRIMARY KEY,
    cuisine TEXT,
    difficulty TEXT,
    cookware_count INTEGER,
    estimated_time INTEGER,
    ingredients TEXT,
    instructions TEXT,
    description TEXT,
    image_url TEXT
);''')

conn.commit()

# load the data from the recipe_analysis.db file
recipe_analysis_conn = sqlite3.connect('recipes_analysis.db')
recipe_analysis_cur = recipe_analysis_conn.cursor()
recipe_analysis_cur.execute('SELECT * FROM recipe_analysis')
recipe_analysis_data = recipe_analysis_cur.fetchall()

for row in recipe_analysis_data:
    # row.append("https://placehold.co/600x400.png?text=Recipe+Image")  # Add a placeholder image URL
    # add the image_url to the tuple
    row = row + (row[8] if len(row) > 8 else "https://placehold.co/600x400.png?text=Recipe+Image",)
    cur.execute('''
    INSERT OR IGNORE INTO recipe_analysis (recipe_id, cuisine, difficulty, cookware_count, estimated_time, ingredients, instructions, description, image_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', row)
conn.commit()

# Clean up
recipe_analysis_cur.close()
recipe_analysis_conn.close()



# cooked recipes table (many to many : user_id to recipe_id)
cur.execute('''
CREATE TABLE IF NOT EXISTS cooked_recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    recipe_id TEXT NOT NULL,
    cooked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (recipe_id) REFERENCES recipe_analysis(recipe_id) ON DELETE CASCADE
);''')

conn.commit()


db_util.retire_cursor(conn, cur)