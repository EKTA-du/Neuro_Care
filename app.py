from flask import Flask
from flask_sqlalchemy import SQLAlchemy
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)

# Configure SQLite database
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///neurocare.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')

# Initialize database
db = SQLAlchemy(app)

# Import models after db initialization to avoid circular imports
from models import User, Patient, GBSCase, Assessment

# Create tables (only needed once)
with app.app_context():
    db.create_all()

@app.route('/')
def home():
    return "Neurocare Flask App Running!"

if __name__ == '__main__':
    app.run(debug=True)