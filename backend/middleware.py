from flask import Flask, jsonify, request
import session_util
from functools import wraps

def verify_session_token():
    def _verify_session_token(f):
        @wraps(f)
        def _verify_session_token(*args, **kwargs):
            if len(request.headers.get('Authorization', '').split(' ')) < 2:
                return jsonify({'error': 'Session token is required'}), 401
            session_token = request.headers.get('Authorization').split(' ')[1]
            if not session_token:
                return jsonify({'error': 'Session token is required'}), 401
            user_id = session_util.get_session_from_id(session_token)
            if not user_id:
                return jsonify({'error': 'Invalid session token'}), 401
            request.user_id = user_id  # Attach user_id to the request object
            return f(*args, **kwargs)
        return _verify_session_token
    return _verify_session_token