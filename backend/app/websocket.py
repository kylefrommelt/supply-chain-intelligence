# Supply Chain Intelligence Platform - WebSocket Event Handlers

from flask_socketio import emit, join_room, leave_room
import logging

logger = logging.getLogger(__name__)

def register_websocket_handlers(socketio):
    """Register WebSocket event handlers."""
    
    @socketio.on('connect')
    def handle_connect():
        """Handle client connection."""
        logger.info('Client connected')
        emit('connected', {'message': 'Connected to Supply Chain Intelligence Platform'})
    
    @socketio.on('disconnect')
    def handle_disconnect():
        """Handle client disconnection."""
        logger.info('Client disconnected')
    
    @socketio.on('join_room')
    def handle_join_room(data):
        """Handle client joining a room."""
        room = data.get('room')
        if room:
            join_room(room)
            emit('joined_room', {'room': room})
            logger.info(f'Client joined room: {room}')
    
    @socketio.on('leave_room')
    def handle_leave_room(data):
        """Handle client leaving a room."""
        room = data.get('room')
        if room:
            leave_room(room)
            emit('left_room', {'room': room})
            logger.info(f'Client left room: {room}')
    
    def emit_risk_alert(alert_data):
        """Emit risk alert to all connected clients."""
        socketio.emit('risk_alert', alert_data)
    
    def emit_shipment_update(shipment_data):
        """Emit shipment update to all connected clients."""
        socketio.emit('shipment_update', shipment_data)
    
    def emit_supplier_status_change(supplier_data):
        """Emit supplier status change to all connected clients."""
        socketio.emit('supplier_status', supplier_data)
