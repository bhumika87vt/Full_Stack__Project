from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import os

print("Using database at:", os.path.abspath("database.db"))

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend


# Connect to DB
def get_db_connection():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn


# Initialize DB + Create table
def init_db():
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()

    cursor.execute('''
        CREATE TABLE IF NOT EXISTS form_data (
            name TEXT,
            email TEXT,
            about TEXT,
            skills TEXT,
            project_title TEXT,
            description TEXT,
            link TEXT
        )
    ''')

    conn.commit()
    conn.close()


init_db()


# Save form data
@app.route('/api/form', methods=['POST'])   # <-- fixed (lowercase)
def save_form():
    data = request.get_json()

    try:
        conn = sqlite3.connect('database.db')
        cursor = conn.cursor()

        cursor.execute('''
            INSERT INTO form_data (name, email, about, skills, project_title, description, link)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (
            data.get('name'),
            data.get('email'),
            data.get('about'),
            data.get('skills'),
            data.get('project_title'),
            data.get('description'),
            data.get('link')
        ))

        conn.commit()
        conn.close()

        return jsonify({'message': 'Data saved successfully'}), 200

    except Exception as e:
        return jsonify({'message': 'Failed to save data', 'error': str(e)}), 500


# Home route
@app.route('/')
def home():
    return 'Server is running!'


if __name__ == '__main__':
    app.run(debug=True)
