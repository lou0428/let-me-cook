import safety_util
from db_util import request_curcon, retire_cursor
import datetime

def create_session(user_id):
    conn, cur = request_curcon()
    session_token = safety_util.generate_secret()
    created_at = datetime.datetime.now()

    try:
        cur.execute('''
            INSERT INTO sessions (user_id, session_token, created_at)
            VALUES (?, ?, ?)
        ''', (user_id, session_token, created_at))
        conn.commit()
        return session_token
    except Exception as e:
        print(f"Error creating session: {e}")
        conn.rollback()
        return None
    finally:
        retire_cursor(conn, cur)
        return session_token

def get_user_id_from_session(session_token):
    conn, cur = request_curcon()

    try:
        cur.execute('''
            SELECT user_id FROM sessions WHERE session_token = ?
        ''', (session_token,))
        result = cur.fetchone()
        return result[0] if result else None
    except Exception as e:
        print(f"Error retrieving user ID from session: {e}")
        return None
    finally:
        retire_cursor(conn, cur)

def delete_session(session_token):
    conn, cur = request_curcon()

    try:
        cur.execute('''
            DELETE FROM sessions WHERE session_token = ?
        ''', (session_token,))
        conn.commit()
    except Exception as e:
        print(f"Error deleting session: {e}")
        conn.rollback()
    finally:
        retire_cursor(conn, cur)

def get_session_from_id(session_token):
    conn, cur = request_curcon()

    try:
        cur.execute('''
            SELECT user_id FROM sessions WHERE session_token = ?
        ''', (session_token,))
        result = cur.fetchone()
        return result[0] if result else None
    except Exception as e:
        print(f"Error retrieving session from ID: {e}")
        return None
    finally:
        retire_cursor(conn, cur)