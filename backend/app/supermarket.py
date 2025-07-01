from flask import Blueprint, jsonify, request, redirect, make_response
import db_util
import session_util
from middleware import verify_session_token

supermarket = Blueprint('supermarket', __name__)

@supermarket.route('/all', methods=['GET'])
@verify_session_token()
def get_all_items():
    conn, cur = db_util.request_curcon()
    try:
        cur.execute('''
            SELECT name, category FROM supermarket
        ''')
        items = cur.fetchall()

        if items:
            return jsonify([{
                'name': item[0],
                'category': item[1]
            } for item in items]), 200
        else:
            return jsonify({'message': 'No items found'}), 404
    except Exception as e:
        print(f"Error retrieving supermarket items: {e}")
        return jsonify({'error': 'Failed to retrieve items'}), 500
    finally:
        db_util.retire_cursor(conn, cur)