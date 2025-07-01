from flask import Blueprint, jsonify, request, redirect, make_response
from middleware import verify_session_token
import db_util
import session_util

user = Blueprint('user', __name__)

@user.route('/user', methods=['GET'])
@verify_session_token()
def get_user_info():
    user_id = request.user_id
    conn, cur = db_util.request_curcon()

    try:
        cur.execute('''
            SELECT id, email, name, created_at FROM users WHERE id = ?
        ''', (user_id,))
        user_info = cur.fetchone()

        if user_info:
            return jsonify({
                'id': user_info[0],
                'email': user_info[1],
                'name': user_info[2],
                'created_at': user_info[3].isoformat()
            }), 200
        else:
            return jsonify({'error': 'User not found'}), 404
    except Exception as e:
        print(f"Error retrieving user info: {e}")
        return jsonify({'error': 'Failed to retrieve user info'}), 500
    finally:
        db_util.retire_cursor(conn, cur)

@user.route('/user', methods=['PATCH'])
@verify_session_token()
def update_user_info():
    user_id = request.user_id
    data = request.get_json()
    email = data.get('email')
    name = data.get('name')

    if not email and not name:
        return jsonify({'error': 'No fields to update'}), 400

    conn, cur = db_util.request_curcon()

    try:
        if email:
            cur.execute('''
                UPDATE users SET email = ? WHERE id = ?
            ''', (email, user_id))
        
        if name:
            cur.execute('''
                UPDATE users SET name = ? WHERE id = ?
            ''', (name, user_id))

        conn.commit()
        return jsonify({'message': 'User info updated successfully'}), 200
    except Exception as e:
        print(f"Error updating user info: {e}")
        conn.rollback()
        return jsonify({'error': 'Failed to update user info'}), 500
    finally:
        db_util.retire_cursor(conn, cur)

@user.route('/logout', methods=['POST'])
@verify_session_token()
def logout():
    session_token = request.headers.get('Authorization')

    if not session_token:
        return jsonify({'error': 'Session token is required'}), 400

    try:
        session_util.delete_session(session_token)
        return jsonify({'message': 'Logged out successfully'}), 200
    except Exception as e:
        print(f"Error logging out: {e}")
        return jsonify({'error': 'Failed to log out'}), 500

@user.route('/delete', methods=['DELETE'])
@verify_session_token()
def delete_user():
    user_id = request.user_id
    session_token = request.headers.get('Authorization')

    if not session_token:
        return jsonify({'error': 'Session token is required'}), 400

    conn, cur = db_util.request_curcon()

    try:
        cur.execute('''
            DELETE FROM users WHERE id = ?
        ''', (user_id,))
        conn.commit()

        session_util.delete_session(session_token)
        return jsonify({'message': 'User deleted successfully'}), 200
    except Exception as e:
        print(f"Error deleting user: {e}")
        conn.rollback()
        return jsonify({'error': 'Failed to delete user'}), 500
    finally:
        db_util.retire_cursor(conn, cur)



# ================
# Users Appliances
# ================

@user.route('/appliances', methods=['GET'])
@verify_session_token()
def get_user_appliances():
    user_id = request.user_id
    conn, cur = db_util.request_curcon()

    try:
        cur.execute('''
            SELECT a.id, a.name, a.type FROM appliances a
            JOIN user_appliances_mtm uam ON a.id = uam.appliance_id
            WHERE uam.user_id = ?
        ''', (user_id,))
        appliances = cur.fetchall()

        if appliances:
            return jsonify([{
                'id': appliance[0],
                'name': appliance[1],
                'type': appliance[2]
            } for appliance in appliances]), 200
        else:
            return jsonify({'message': 'No appliances found for user'}), 404
    except Exception as e:
        print(f"Error retrieving user appliances: {e}")
        return jsonify({'error': 'Failed to retrieve user appliances'}), 500
    finally:
        db_util.retire_cursor(conn, cur)

@user.route('/appliances/add', methods=['POST'])
@verify_session_token()
def add_user_appliance():
    user_id = request.user_id
    data = request.get_json()
    appliance_id = data.get('appliance_id')

    if not appliance_id:
        return jsonify({'error': 'Appliance ID is required'}), 400

    conn, cur = db_util.request_curcon()

    try:
        # check if the appliance-user relationship already exists
        cur.execute('''
            SELECT 1 FROM user_appliances_mtm WHERE user_id = ? AND appliance_id = ?
        ''', (user_id, appliance_id))
        if cur.fetchone():
            return jsonify({'error': 'Appliance already added to user account'}), 400

        cur.execute('''
            INSERT INTO user_appliances_mtm (user_id, appliance_id)
            VALUES (?, ?)
        ''', (user_id, appliance_id))
        conn.commit()

        # return '/appliances' to redirect to the user's appliances list
        return redirect('/v1/user/appliances', code=303)
    except Exception as e:
        print(f"Error adding appliance: {e}")
        conn.rollback()
        return jsonify({'error': 'Failed to add appliance to user account'}), 500
    finally:
        db_util.retire_cursor(conn, cur)

@user.route('/appliances/{applianceID}', methods=['POST'])
@verify_session_token()
def remove_user_appliance(applianceID):
    user_id = request.user_id
    conn, cur = db_util.request_curcon()

    try:
        cur.execute('''
            DELETE FROM user_appliances_mtm WHERE user_id = ? AND appliance_id = ?
        ''', (user_id, applianceID))
        conn.commit()

        # return '/appliances' to redirect to the user's appliances list
        return redirect('/v1/user/appliances', code=303)
    except Exception as e:
        print(f"Error removing appliance: {e}")
        conn.rollback()
        return jsonify({'error': 'Failed to remove appliance from user account'}), 500
    finally:
        db_util.retire_cursor(conn, cur)