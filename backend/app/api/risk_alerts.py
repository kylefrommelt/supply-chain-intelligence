# Supply Chain Intelligence Platform - Risk Alerts API

from flask import Blueprint, jsonify

risk_alerts_bp = Blueprint('risk_alerts', __name__)

@risk_alerts_bp.route('/risk-alerts', methods=['GET'])
def get_risk_alerts():
    """Get list of risk alerts."""
    return jsonify({
        'success': True,
        'data': {
            'alerts': []
        }
    })
