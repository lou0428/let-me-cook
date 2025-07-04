from flask import Flask
from flask_cors import CORS

from app.fridge import fridge
from app.receipt import receipt

API_VERSION = 'v1'

def create_app():
    app = Flask(__name__)
    CORS(app, resources={r"/*": {"origins": "*"}})

    @app.route('/')
    def index():
        return '你好 World!'
    
    app.register_blueprint(fridge, url_prefix=f'/{API_VERSION}/fridge')
    app.register_blueprint(receipt, url_prefix=f'/{API_VERSION}/receipt')
    
    return app