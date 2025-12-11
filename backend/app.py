from flask import Flask
from flask_cors import CORS
import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from backend.database import init_db
from backend.blueprints.clients import clients_bp
from backend.blueprints.routines import routines_bp
from backend.blueprints.admin import admin_bp

def create_app():
    app = Flask(__name__)
    app.secret_key = 'supersecretkey'
    
    # Enable CORS for all routes (allow everything for simplicity in this dev environment)
    CORS(app)

    # Initialize Database
    init_db(app)

    # Register Blueprints
    app.register_blueprint(clients_bp, url_prefix='/api/clients')
    app.register_blueprint(routines_bp, url_prefix='/api/routines')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')

    @app.route('/')
    def home():
        return {"message": "Gym System API is running!"}

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
