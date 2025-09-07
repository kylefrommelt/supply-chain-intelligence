#!/usr/bin/env python3
# Supply Chain Intelligence Platform - Application Entry Point

import os
from app import create_app, socketio

# Create Flask application instance
app = create_app()

if __name__ == '__main__':
    # Configuration for development server
    debug_mode = os.environ.get('FLASK_DEBUG', 'True').lower() == 'true'
    port = int(os.environ.get('PORT', 5000))
    host = os.environ.get('HOST', '0.0.0.0')
    
    print(f"Starting Supply Chain Intelligence Platform...")
    print(f"Environment: {os.environ.get('FLASK_ENV', 'development')}")
    print(f"Debug mode: {debug_mode}")
    print(f"Server: http://{host}:{port}")
    print(f"Health check: http://{host}:{port}/api/health")
    
    # Run the application with SocketIO support
    socketio.run(
        app,
        host=host,
        port=port,
        debug=debug_mode,
        use_reloader=debug_mode
    )
