from flask import Blueprint, jsonify
from backend.database import get_db

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/stats', methods=['GET'])
def get_stats():
    db = get_db()
    total_clients = db.execute('SELECT COUNT(*) FROM clients').fetchone()[0]
    active_clients = db.execute("SELECT COUNT(*) FROM clients WHERE status = 'Active'").fetchone()[0]
    total_routines = db.execute('SELECT COUNT(*) FROM routines').fetchone()[0]
    
    return jsonify({
        'total_clients': total_clients,
        'active_clients': active_clients,
        'total_routines': total_routines
    })
