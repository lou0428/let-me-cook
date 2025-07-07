from flask import Blueprint, jsonify, request, redirect, make_response
import db_util
import session_util
import safety_util

auth = Blueprint('auth', __name__)

@auth.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    name = data.get('name')

    # hash and salt the password using safety_util
    password = safety_util.hash_password(password)

    if not email or not password or not name:
        return jsonify({'error': 'Missing required fields'}), 400

    conn, cur = db_util.request_curcon()
    try:
        cur.execute('''
            INSERT INTO users (email, password, name)
            VALUES (?, ?, ?)
        ''', (email, password, name))
        conn.commit()
        return jsonify({'message': 'User registered successfully'}), 201
    except Exception as e:
        print(f"Error registering user: {e}")
        conn.rollback()
        return jsonify({'error': 'User registration failed'}), 500
    finally:
        db_util.retire_cursor(conn, cur)

@auth.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'error': 'Missing required fields'}), 400

    conn, cur = db_util.request_curcon()
    try:
        # cur.execute('''
        #     SELECT id FROM users WHERE email = ? AND password = ?
        # ''', (email, password))
        # user = cur.fetchone()

        cur.execute('''
            SELECT id, password FROM users WHERE email = ?
        ''', (email,))
        user = cur.fetchone()

        if user and safety_util.check_password(password, user[1]):
            # If the password matches, we can create a session
            user_id = user[0]
            cur.execute('''
                SELECT id FROM users WHERE id = ? AND password = ?
            ''', (user_id, safety_util.hash_password(password)))
            user = cur.fetchone()

            session_token = session_util.create_session(user_id)

            return jsonify({'message': 'Login successful', 'session_token': session_token}), 200
        else:
            return jsonify({'error': 'Invalid credentials'}), 401
    except Exception as e:
        print(f"Error logging in: {e}")
        return jsonify({'error': 'Login failed'}), 500
    finally:
        db_util.retire_cursor(conn, cur)