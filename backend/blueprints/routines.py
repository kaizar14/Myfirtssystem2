from flask import Blueprint, jsonify, request
from backend.database import get_db

routines_bp = Blueprint('routines', __name__)

@routines_bp.route('/', methods=['GET'])
def get_routines():
    db = get_db()
    # Join with clients to get client name if needed, or just return basic info
    routines = db.execute('''
        SELECT routines.*, clients.name as client_name 
        FROM routines 
        LEFT JOIN clients ON routines.client_id = clients.id
    ''').fetchall()
    return jsonify([dict(r) for r in routines])

@routines_bp.route('/', methods=['POST'])
def add_routine():
    data = request.json
    db = get_db()
    cursor = db.execute(
        'INSERT INTO routines (client_id, name, description) VALUES (?, ?, ?)',
        (data['client_id'], data['name'], data['description'])
    )
    db.commit()
    return jsonify({'id': cursor.lastrowid, 'message': 'Routine created'}), 201

@routines_bp.route('/client/<int:client_id>', methods=['GET'])
def get_client_routines(client_id):
    db = get_db()
    routines = db.execute('SELECT * FROM routines WHERE client_id = ?', (client_id,)).fetchall()
    return jsonify([dict(r) for r in routines])
