from flask import Blueprint, jsonify, request, redirect, make_response
import db_util
import session_util
from middleware import verify_session_token

appliances = Blueprint('appliances', __name__)

@appliances.route('/all', methods=['GET'])
@verify_session_token()
def get_all_appliances():
    conn, cur = db_util.request_curcon()
    try:
        cur.execute('''
            SELECT id, name, type FROM appliances
        ''')
        appliances = cur.fetchall()

        if appliances:
            return jsonify([{
                'id': appliance[0],
                'name': appliance[1],
                'type': appliance[2]
            } for appliance in appliances]), 200
        else:
            return jsonify({'message': 'No appliances found'}), 404
    except Exception as e:
        print(f"Error retrieving appliances: {e}")
        return jsonify({'error': 'Failed to retrieve appliances'}), 500
    finally:
        db_util.retire_cursor(conn, cur)