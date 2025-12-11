from flask import Blueprint, jsonify, request
from backend.database import get_db

clients_bp = Blueprint('clients', __name__)

@clients_bp.route('/', methods=['GET'])
def get_clients():
    db = get_db()
    clients = db.execute('SELECT * FROM clients').fetchall()
    return jsonify([dict(client) for client in clients])

@clients_bp.route('/', methods=['POST'])
def add_client():
    data = request.json
    db = get_db()
    cursor = db.execute(
        'INSERT INTO clients (name, email, phone) VALUES (?, ?, ?)',
        (data['name'], data.get('email'), data.get('phone'))
    )
    db.commit()
    return jsonify({'id': cursor.lastrowid, 'message': 'Client added'}), 201

@clients_bp.route('/<int:client_id>', methods=['PUT'])
def update_client(client_id):
    data = request.json
    db = get_db()
    db.execute(
        'UPDATE clients SET name = ?, email = ?, phone = ?, status = ? WHERE id = ?',
        (data['name'], data.get('email'), data.get('phone'), data.get('status'), client_id)
    )
    db.commit()
    return jsonify({'message': 'Client updated'})

@clients_bp.route('/<int:client_id>', methods=['DELETE'])
def delete_client(client_id):
    db = get_db()
    db.execute('DELETE FROM clients WHERE id = ?', (client_id,))
    db.commit()
    return jsonify({'message': 'Client deleted'})
