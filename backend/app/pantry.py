from flask import Blueprint, jsonify, request, redirect, make_response
from middleware import verify_session_token
import db_util

pantry = Blueprint('pantry', __name__)

@pantry.route('/items', methods=['GET'])
@verify_session_token()
def get_pantry_items():
    user_id = request.user_id
    conn, cur = db_util.request_curcon()

    try:
        cur.execute('''
            SELECT pantry.item_id, pantry.quantity, supermarket.category FROM pantry JOIN supermarket ON pantry.item_id = supermarket.name WHERE pantry.user_id = ?
        ''', (user_id,))
        items = cur.fetchall()

        if items:
            # return jsonify([{
            #     'item_name': item[0],
            #     'quantity': item[1],
            #     'category': item[2]
            # } for item in items]), 200
            grouped_items = {}

            # Iterate through the items and group them by category
            for item in items:
                item_name = item[0]
                quantity = item[1]
                category = item[2]

                if category not in grouped_items:
                    grouped_items[category] = []
                
                grouped_items[category].append({
                    'item_name': item_name,
                    'quantity': quantity
                })
            return jsonify(grouped_items), 200
        else:
            return jsonify({'message': 'No items found in pantry'}), 404
    except Exception as e:
        print(f"Error retrieving pantry items: {e}")
        return jsonify({'error': 'Failed to retrieve items from pantry'}), 500
    finally:
        db_util.retire_cursor(conn, cur)

@pantry.route('/items', methods=['POST'])
@verify_session_token()
def add_pantry_item():
    """Add a list of items with quantities to the user's pantry."""
    user_id = request.user_id

    data = request.get_json()['items'] if request.get_json() and 'items' in request.get_json() else None

    if not data or not isinstance(data, list):
        return jsonify({'error': 'Invalid data format, expected a list of items'}), 400
    
    conn, cur = db_util.request_curcon()
    
    # verify that all item ids are valid in the supermarket
    # if the items are not valid, return an error
    item_ids = [item['item_id'] for item in data if 'item_id' in item]
    if not item_ids:
        return jsonify({'error': 'No valid item IDs provided'}), 400
    
    try:
        cur.execute('''
            SELECT name FROM supermarket WHERE name IN ({})
        '''.format(','.join(['?'] * len(item_ids))), item_ids)
        valid_items = {item[0] for item in cur.fetchall()}
        invalid_items = [item['item_id'] for item in data if item['item_id'] not in valid_items]
        if invalid_items:
            return jsonify({'error': f'Invalid item IDs: {", ".join(map(str, invalid_items))}'}), 400
        # Insert items into the pantry
        for item in data:
            item_id = item.get('item_id')
            quantity = item.get('quantity', 1)
            if not item_id or not isinstance(quantity, int) or quantity <= 0:
                return jsonify({'error': 'Invalid item ID or quantity'}), 400
            # Check if the item already exists in the pantry for the user, if so add to the quantity
            cur.execute('''
                SELECT quantity FROM pantry WHERE user_id = ? AND item_id = ?
            ''', (user_id, item_id))
            existing_item = cur.fetchone()
            if existing_item:
                new_quantity = existing_item[0] + quantity
                cur.execute('''
                    UPDATE pantry SET quantity = ? WHERE user_id = ? AND item_id = ?
                ''', (new_quantity, user_id, item_id))
            else:
                cur.execute('''
                    INSERT INTO pantry (user_id, item_id, quantity)
                    VALUES (?, ?, ?)
                ''', (user_id, item_id, quantity))
        conn.commit()
        return jsonify({'message': 'Items added to pantry successfully'}), 201
    except Exception as e:
        print(f"Error adding items to pantry: {e}")
        conn.rollback()
        return jsonify({'error': 'Failed to add items to pantry'}), 500
    finally:
        db_util.retire_cursor(conn, cur)

@pantry.route('/items/<item_id>', methods=['PATCH'])
@verify_session_token()
def modify_pantry_item(item_id):
    """Modify the quantity of an item in the user's pantry."""
    user_id = request.user_id
    data = request.get_json()

    if not data or 'quantity' not in data:
        return jsonify({'error': 'Invalid data format, expected a quantity'}), 400

    quantity = data['quantity']
    if not isinstance(quantity, int) or quantity <= 0:
        return jsonify({'error': 'Invalid quantity, must be a positive integer'}), 400

    conn, cur = db_util.request_curcon()

    try:
        cur.execute('''
            UPDATE pantry SET quantity = ? WHERE user_id = ? AND item_id = ?
        ''', (quantity, user_id, item_id))
        if cur.rowcount == 0:
            return jsonify({'error': 'Item not found in pantry'}), 404
        conn.commit()
        return jsonify({'message': 'Item quantity updated successfully'}), 200
    except Exception as e:
        print(f"Error updating pantry item: {e}")
        conn.rollback()
        return jsonify({'error': 'Failed to update item in pantry'}), 500
    finally:
        db_util.retire_cursor(conn, cur)


@pantry.route('/items/<item_id>', methods=['DELETE'])
@verify_session_token()
def delete_pantry_item(item_id):
    """Delete an item from the user's pantry."""
    user_id = request.user_id
    conn, cur = db_util.request_curcon()

    try:
        cur.execute('''
            DELETE FROM pantry WHERE user_id = ? AND item_id = ?
        ''', (user_id, item_id))
        if cur.rowcount == 0:
            return jsonify({'error': 'Item not found in pantry'}), 404
        conn.commit()
        return jsonify({'message': 'Item deleted from pantry successfully'}), 200
    except Exception as e:
        print(f"Error deleting pantry item: {e}")
        conn.rollback()
        return jsonify({'error': 'Failed to delete item from pantry'}), 500
    finally:
        db_util.retire_cursor(conn, cur)