# Supply Chain Intelligence Platform - Shipments API

from flask import Blueprint, jsonify

shipments_bp = Blueprint('shipments', __name__)

@shipments_bp.route('/shipments', methods=['GET'])
def get_shipments():
    """Get list of shipments."""
    return jsonify({
        'success': True,
        'data': {
            'shipments': []
        }
    })
