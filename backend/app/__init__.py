from flask import Flask
from flask_cors import CORS
from .routes import api_bp


def create_app():
    """Create and configure the Flask application"""
    app = Flask(__name__)

    # Enable CORS for all domains on all routes
    CORS(app)

    # Register blueprints
    app.register_blueprint(api_bp, url_prefix="/api")

    return app
