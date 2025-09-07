# Supply Chain Intelligence Platform - Analytics API

from flask import Blueprint, jsonify

analytics_bp = Blueprint('analytics', __name__)

@analytics_bp.route('/analytics', methods=['GET'])
def get_analytics():
    """Get analytics dashboard data."""
    return jsonify({
        'success': True,
        'data': {
            'totalSuppliers': 247,
            'activeShipments': 89,
            'riskAlerts': 12,
            'avgRiskScore': 3.2,
            'monthlySpend': 2450000,
            'onTimeDeliveryRate': 94.2
        }
    })
