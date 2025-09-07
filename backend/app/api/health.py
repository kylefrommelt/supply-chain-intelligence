# Supply Chain Intelligence Platform - Health Check API

from datetime import datetime
from flask import Blueprint, jsonify
from sqlalchemy import text
from app import db, cache

health_bp = Blueprint('health', __name__)

@health_bp.route('/health', methods=['GET'])
def health_check():
    """
    Comprehensive health check endpoint for monitoring system status.
    
    This endpoint checks:
    - Database connectivity
    - Cache connectivity
    - System timestamp
    - Basic application status
    
    Returns:
        JSON response with health status and system information
    """
    
    health_status = {
        'status': 'healthy',
        'timestamp': datetime.utcnow().isoformat(),
        'version': '1.0.0',
        'environment': 'development',  # This would come from config
        'checks': {}
    }
    
    # Database health check
    try:
        # Simple query to test database connectivity
        db.session.execute(text('SELECT 1'))
        health_status['checks']['database'] = {
            'status': 'healthy',
            'response_time_ms': 0  # You could measure actual response time
        }
    except Exception as e:
        health_status['status'] = 'unhealthy'
        health_status['checks']['database'] = {
            'status': 'unhealthy',
            'error': str(e)
        }
    
    # Cache health check
    try:
        # Test cache connectivity
        cache.set('health_check', 'ok', timeout=10)
        cache_value = cache.get('health_check')
        
        if cache_value == 'ok':
            health_status['checks']['cache'] = {
                'status': 'healthy'
            }
        else:
            health_status['checks']['cache'] = {
                'status': 'degraded',
                'message': 'Cache not responding correctly'
            }
    except Exception as e:
        health_status['checks']['cache'] = {
            'status': 'unhealthy',
            'error': str(e)
        }
    
    # Application metrics
    health_status['metrics'] = {
        'uptime_seconds': 0,  # You could track actual uptime
        'memory_usage_mb': 0,  # You could get actual memory usage
        'active_connections': 0  # You could track active connections
    }
    
    # Determine overall status
    if any(check.get('status') == 'unhealthy' for check in health_status['checks'].values()):
        health_status['status'] = 'unhealthy'
        return jsonify(health_status), 503
    elif any(check.get('status') == 'degraded' for check in health_status['checks'].values()):
        health_status['status'] = 'degraded'
        return jsonify(health_status), 200
    
    return jsonify(health_status), 200

@health_bp.route('/health/ready', methods=['GET'])
def readiness_check():
    """
    Kubernetes readiness probe endpoint.
    
    Returns:
        Simple OK response if application is ready to serve traffic
    """
    try:
        # Check if database is accessible
        db.session.execute(text('SELECT 1'))
        return jsonify({'status': 'ready'}), 200
    except Exception:
        return jsonify({'status': 'not ready'}), 503

@health_bp.route('/health/live', methods=['GET'])
def liveness_check():
    """
    Kubernetes liveness probe endpoint.
    
    Returns:
        Simple OK response if application is alive
    """
    return jsonify({'status': 'alive'}), 200
