import db_util

conn, cur = db_util.request_curcon()

# Create the tables if they do not exist
cur.execute('''
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);''')

conn.commit()

cur.execute('''
CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    session_token TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);''')

conn.commit()

cur.execute('''
CREATE TABLE IF NOT EXISTS appliances (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL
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
    name TEXT NOT NULL UNIQUE PRIMARY KEY,
    category TEXT NOT NULL
);''')

conn.commit()

# populate supermarket with initial data
supermarket_items = [
    ('Apples', 'Fruits'),
    ('Bananas', 'Fruits'),
    ('Carrots', 'Vegetables'),
    ('Broccoli', 'Vegetables'),
    ('Chicken Breast', 'Meat'),
    ('Ground Beef', 'Meat'),
    ('Salmon', 'Fish'),
    ('Eggs', 'Dairy'),
    ('Milk', 'Dairy'),
    ('Cheese', 'Dairy'),
    ('Bread', 'Bakery'),
    ('Rice', 'Grains'),
    ('Pasta', 'Grains'),
    ('Olive Oil', 'Condiments'),
    ('Salt', 'Condiments'),
    ('Pepper', 'Condiments')
]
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
    item_id TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES supermarket(name) ON DELETE CASCADE
);''')

conn.commit()

db_util.retire_cursor(conn, cur)