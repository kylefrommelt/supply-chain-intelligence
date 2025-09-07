// Supply Chain Intelligence Platform - WebSocket Service

import { io, Socket } from 'socket.io-client';
import { WebSocketMessage } from '../types';

class WebSocketService {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 5000;

  connect(): void {
    const wsUrl = process.env.REACT_APP_WS_URL || 'http://localhost:5000';
    
    this.socket = io(wsUrl, {
      transports: ['websocket'],
      autoConnect: true,
    });

    this.socket.on('connect', () => {
      console.log('WebSocket connected');
      this.reconnectAttempts = 0;
    });

    this.socket.on('disconnect', () => {
      console.log('WebSocket disconnected');
      this.handleReconnect();
    });

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      this.handleReconnect();
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
      
      setTimeout(() => {
        if (this.socket) {
          this.socket.connect();
        }
      }, this.reconnectInterval);
    } else {
      console.error('Max reconnection attempts reached');
    }
  }

  // Subscribe to real-time updates
  onRiskAlert(callback: (alert: any) => void): void {
    if (this.socket) {
      this.socket.on('risk_alert', callback);
    }
  }

  onShipmentUpdate(callback: (shipment: any) => void): void {
    if (this.socket) {
      this.socket.on('shipment_update', callback);
    }
  }

  onSupplierStatusChange(callback: (supplier: any) => void): void {
    if (this.socket) {
      this.socket.on('supplier_status', callback);
    }
  }

  // Send messages
  sendMessage(type: string, data: any): void {
    if (this.socket && this.socket.connected) {
      this.socket.emit(type, data);
    }
  }

  // Join specific rooms for targeted updates
  joinRoom(room: string): void {
    if (this.socket) {
      this.socket.emit('join_room', room);
    }
  }

  leaveRoom(room: string): void {
    if (this.socket) {
      this.socket.emit('leave_room', room);
    }
  }

  // Remove listeners
  removeAllListeners(): void {
    if (this.socket) {
      this.socket.removeAllListeners();
    }
  }

  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

// Create singleton instance
const websocketService = new WebSocketService();
export default websocketService;
