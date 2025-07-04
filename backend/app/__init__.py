from flask import Flask
from flask_cors import CORS

from app.auth import auth
from app.user import user
from app.appliances import appliances
from app.pantry import pantry
from app.supermarket import supermarket
from app.recipes import recipes

API_VERSION = 'v1'

def create_app():
    app = Flask(__name__)
    CORS(app, resources={r"/*": {"origins": "*"}})

    @app.route('/')
    def index():
        return '你好 World!'
    
    app.register_blueprint(auth, url_prefix=f'/{API_VERSION}/auth')
    app.register_blueprint(user, url_prefix=f'/{API_VERSION}/user')
    app.register_blueprint(appliances, url_prefix=f'/{API_VERSION}/appliances')
    app.register_blueprint(pantry, url_prefix=f'/{API_VERSION}/pantry')
    app.register_blueprint(supermarket, url_prefix=f'/{API_VERSION}/supermarket')
    app.register_blueprint(recipes, url_prefix=f'/{API_VERSION}/recipes')
    
    return app