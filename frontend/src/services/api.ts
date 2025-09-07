// Supply Chain Intelligence Platform - API Service Layer

import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  Supplier, 
  RiskAlert, 
  Shipment, 
  AnalyticsData, 
  ApiResponse 
} from '../types';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.REACT_APP_API_URL || '/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor for authentication
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('authToken');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Supplier Management
  async getSuppliers(): Promise<Supplier[]> {
    const response = await this.api.get<ApiResponse<Supplier[]>>('/suppliers');
    return response.data.data;
  }

  async getSupplier(id: string): Promise<Supplier> {
    const response = await this.api.get<ApiResponse<Supplier>>(`/suppliers/${id}`);
    return response.data.data;
  }

  async updateSupplier(id: string, data: Partial<Supplier>): Promise<Supplier> {
    const response = await this.api.put<ApiResponse<Supplier>>(`/suppliers/${id}`, data);
    return response.data.data;
  }

  async createSupplier(data: Omit<Supplier, 'id'>): Promise<Supplier> {
    const response = await this.api.post<ApiResponse<Supplier>>('/suppliers', data);
    return response.data.data;
  }

  // Risk Management
  async getRiskAlerts(): Promise<RiskAlert[]> {
    const response = await this.api.get<ApiResponse<RiskAlert[]>>('/risk-alerts');
    return response.data.data;
  }

  async resolveRiskAlert(id: string): Promise<void> {
    await this.api.patch(`/risk-alerts/${id}/resolve`);
  }

  async createRiskAlert(data: Omit<RiskAlert, 'id'>): Promise<RiskAlert> {
    const response = await this.api.post<ApiResponse<RiskAlert>>('/risk-alerts', data);
    return response.data.data;
  }

  // Shipment Tracking
  async getShipments(): Promise<Shipment[]> {
    const response = await this.api.get<ApiResponse<Shipment[]>>('/shipments');
    return response.data.data;
  }

  async getShipment(id: string): Promise<Shipment> {
    const response = await this.api.get<ApiResponse<Shipment>>(`/shipments/${id}`);
    return response.data.data;
  }

  async updateShipmentStatus(id: string, status: Shipment['status']): Promise<Shipment> {
    const response = await this.api.patch<ApiResponse<Shipment>>(`/shipments/${id}/status`, { status });
    return response.data.data;
  }

  // Analytics
  async getAnalytics(): Promise<AnalyticsData> {
    const response = await this.api.get<ApiResponse<AnalyticsData>>('/analytics');
    return response.data.data;
  }

  async getSupplierAnalytics(supplierId: string): Promise<any> {
    const response = await this.api.get<ApiResponse<any>>(`/analytics/suppliers/${supplierId}`);
    return response.data.data;
  }

  // Health Check
  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    const response = await this.api.get<ApiResponse<{ status: string; timestamp: string }>>('/health');
    return response.data.data;
  }

  // File Upload (for bulk data imports)
  async uploadFile(file: File, type: 'suppliers' | 'shipments'): Promise<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    const response = await this.api.post<ApiResponse<any>>('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  }

  // Search functionality
  async searchSuppliers(query: string): Promise<Supplier[]> {
    const response = await this.api.get<ApiResponse<Supplier[]>>(`/suppliers/search?q=${encodeURIComponent(query)}`);
    return response.data.data;
  }

  async searchShipments(query: string): Promise<Shipment[]> {
    const response = await this.api.get<ApiResponse<Shipment[]>>(`/shipments/search?q=${encodeURIComponent(query)}`);
    return response.data.data;
  }
}

// Create singleton instance
const apiService = new ApiService();
export default apiService;
