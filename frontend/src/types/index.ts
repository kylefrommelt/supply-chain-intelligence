// Supply Chain Intelligence Platform - Type Definitions

export interface Supplier {
  id: string;
  name: string;
  location: string;
  riskScore: number;
  status: 'active' | 'warning' | 'critical';
  lastUpdated: string;
  categories: string[];
  performance: {
    onTimeDelivery: number;
    qualityScore: number;
    costEfficiency: number;
  };
}

export interface RiskAlert {
  id: string;
  supplierId: string;
  supplierName: string;
  type: 'geopolitical' | 'financial' | 'operational' | 'environmental';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: string;
  resolved: boolean;
  impact: string;
  recommendations: string[];
}

export interface Shipment {
  id: string;
  supplierId: string;
  supplierName: string;
  origin: string;
  destination: string;
  status: 'in-transit' | 'delivered' | 'delayed' | 'customs';
  estimatedDelivery: string;
  actualDelivery?: string;
  value: number;
  items: ShipmentItem[];
  trackingNumber: string;
}

export interface ShipmentItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  category: string;
}

export interface AnalyticsData {
  totalSuppliers: number;
  activeShipments: number;
  riskAlerts: number;
  avgRiskScore: number;
  monthlySpend: number;
  onTimeDeliveryRate: number;
  supplierPerformance: {
    labels: string[];
    data: number[];
  };
  riskTrends: {
    date: string;
    riskScore: number;
  }[];
  spendByCategory: {
    category: string;
    amount: number;
  }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'analyst';
  department: string;
  avatar?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface WebSocketMessage {
  type: 'risk_alert' | 'shipment_update' | 'supplier_status';
  data: any;
  timestamp: string;
}
