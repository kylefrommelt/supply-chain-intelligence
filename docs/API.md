# Supply Chain Intelligence Platform - API Documentation

## 🔗 API Overview

The Supply Chain Intelligence Platform provides a comprehensive RESTful API for managing suppliers, shipments, risk alerts, and analytics. This API demonstrates enterprise-level design patterns and best practices.

**Base URL**: `https://api.supplychain.example.com/api/v1`  
**Authentication**: JWT Bearer Token  
**Content-Type**: `application/json`

## 🔐 Authentication

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@company.com",
  "password": "secure_password"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
    "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
    "user": {
      "id": "user-123",
      "name": "John Doe",
      "email": "user@company.com",
      "role": "manager"
    }
  }
}
```

### Using Authentication
Include the JWT token in the Authorization header:
```http
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...
```

## 🏢 Suppliers API

### List Suppliers
```http
GET /suppliers?page=1&limit=20&status=active&risk_category=high
```

**Query Parameters:**
- `page` (integer): Page number (default: 1)
- `limit` (integer): Items per page (default: 20, max: 100)
- `status` (string): Filter by status (active, inactive, suspended)
- `risk_category` (string): Filter by risk level (low, medium, high, critical)
- `country` (string): Filter by country
- `search` (string): Search by name or supplier code

**Response:**
```json
{
  "success": true,
  "data": {
    "suppliers": [
      {
        "id": "supplier-123",
        "name": "Acme Manufacturing Co.",
        "supplier_code": "ACM001",
        "location": "Detroit, USA",
        "status": "active",
        "risk_score": 2.3,
        "risk_category": "low",
        "performance": {
          "on_time_delivery": 94.5,
          "quality_score": 87.2,
          "cost_efficiency": 91.8
        },
        "categories": ["Electronics", "Components"],
        "created_at": "2024-01-15T10:30:00Z",
        "updated_at": "2024-03-20T14:45:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 247,
      "pages": 13
    }
  }
}
```

### Get Supplier Details
```http
GET /suppliers/{supplier_id}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "supplier-123",
    "name": "Acme Manufacturing Co.",
    "legal_name": "Acme Manufacturing Corporation",
    "supplier_code": "ACM001",
    "email": "contact@acme-mfg.com",
    "phone": "+1-555-0123",
    "website": "https://acme-mfg.com",
    "address": {
      "line1": "123 Industrial Blvd",
      "city": "Detroit",
      "state": "MI",
      "postal_code": "48201",
      "country": "USA"
    },
    "business_info": {
      "industry": "Manufacturing",
      "business_type": "manufacturer",
      "employee_count": 500,
      "annual_revenue": 50000000
    },
    "risk_assessment": {
      "risk_score": 2.3,
      "risk_category": "low",
      "risk_factors": [
        "Geographic concentration",
        "Single point of failure"
      ]
    },
    "performance": {
      "on_time_delivery_rate": 94.5,
      "quality_score": 87.2,
      "cost_efficiency_score": 91.8,
      "response_time_hours": 4.2
    },
    "certifications": [
      "ISO 9001:2015",
      "ISO 14001:2015",
      "IATF 16949:2016"
    ],
    "primary_contact": {
      "name": "Jane Smith",
      "email": "jane.smith@acme-mfg.com",
      "phone": "+1-555-0124"
    }
  }
}
```

### Create Supplier
```http
POST /suppliers
Content-Type: application/json

{
  "name": "New Supplier Inc.",
  "supplier_code": "NEW001",
  "email": "contact@newsupplier.com",
  "country": "Canada",
  "categories": ["Raw Materials"],
  "primary_contact": {
    "name": "Bob Johnson",
    "email": "bob@newsupplier.com"
  }
}
```

### Update Supplier
```http
PUT /suppliers/{supplier_id}
Content-Type: application/json

{
  "status": "suspended",
  "risk_score": 4.2,
  "notes": "Suspended due to quality issues"
}
```

## 🚚 Shipments API

### List Shipments
```http
GET /shipments?status=in-transit&supplier_id=supplier-123
```

**Query Parameters:**
- `status` (string): Filter by status (in-transit, delivered, delayed, customs)
- `supplier_id` (string): Filter by supplier
- `origin` (string): Filter by origin location
- `destination` (string): Filter by destination

**Response:**
```json
{
  "success": true,
  "data": {
    "shipments": [
      {
        "id": "shipment-456",
        "supplier_id": "supplier-123",
        "supplier_name": "Acme Manufacturing Co.",
        "tracking_number": "TRK123456789",
        "origin": "Detroit, MI, USA",
        "destination": "Pittsburgh, PA, USA",
        "status": "in-transit",
        "estimated_delivery": "2024-03-25T16:00:00Z",
        "value": 125000.00,
        "items_count": 15,
        "created_at": "2024-03-20T09:15:00Z"
      }
    ]
  }
}
```

### Get Shipment Details
```http
GET /shipments/{shipment_id}
```

### Update Shipment Status
```http
PATCH /shipments/{shipment_id}/status
Content-Type: application/json

{
  "status": "delivered",
  "actual_delivery": "2024-03-25T14:30:00Z",
  "notes": "Delivered successfully"
}
```

## ⚠️ Risk Alerts API

### List Risk Alerts
```http
GET /risk-alerts?severity=high&resolved=false
```

**Response:**
```json
{
  "success": true,
  "data": {
    "alerts": [
      {
        "id": "alert-789",
        "supplier_id": "supplier-123",
        "supplier_name": "Acme Manufacturing Co.",
        "type": "geopolitical",
        "severity": "high",
        "title": "Trade Disruption Risk",
        "description": "Potential trade restrictions affecting supplier region",
        "impact": "Delivery delays of 2-3 weeks expected",
        "recommendations": [
          "Identify alternative suppliers",
          "Increase safety stock",
          "Monitor situation closely"
        ],
        "resolved": false,
        "created_at": "2024-03-22T11:20:00Z"
      }
    ]
  }
}
```

### Resolve Risk Alert
```http
PATCH /risk-alerts/{alert_id}/resolve
Content-Type: application/json

{
  "resolution_notes": "Alternative supplier secured, risk mitigated"
}
```

## 📊 Analytics API

### Get Dashboard Analytics
```http
GET /analytics/dashboard
```

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": {
      "total_suppliers": 247,
      "active_shipments": 89,
      "risk_alerts": 12,
      "avg_risk_score": 3.2,
      "monthly_spend": 2450000,
      "on_time_delivery_rate": 94.2
    },
    "trends": {
      "risk_score_trend": [
        {"date": "2024-01", "value": 2.8},
        {"date": "2024-02", "value": 3.1},
        {"date": "2024-03", "value": 3.2}
      ],
      "spend_by_category": [
        {"category": "Electronics", "amount": 850000},
        {"category": "Raw Materials", "amount": 620000}
      ]
    }
  }
}
```

### Get Supplier Analytics
```http
GET /analytics/suppliers/{supplier_id}
```

### Get Performance Metrics
```http
GET /analytics/performance?period=30d&metric=delivery_rate
```

## 🔍 Search API

### Global Search
```http
GET /search?q=acme&type=suppliers,shipments
```

**Response:**
```json
{
  "success": true,
  "data": {
    "suppliers": [...],
    "shipments": [...],
    "total_results": 15
  }
}
```

## 📤 File Upload API

### Upload Bulk Data
```http
POST /upload
Content-Type: multipart/form-data

file: [CSV/Excel file]
type: suppliers
```

**Response:**
```json
{
  "success": true,
  "data": {
    "processed": 150,
    "created": 25,
    "updated": 125,
    "errors": []
  }
}
```

## 🏥 Health Check API

### System Health
```http
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-03-22T15:30:00Z",
  "version": "1.0.0",
  "checks": {
    "database": {"status": "healthy"},
    "cache": {"status": "healthy"}
  }
}
```

### Readiness Check
```http
GET /health/ready
```

### Liveness Check
```http
GET /health/live
```

## 🔌 WebSocket Events

### Connection
```javascript
const socket = io('wss://api.supplychain.example.com');

socket.on('connect', () => {
  console.log('Connected to Supply Chain Intelligence Platform');
});
```

### Real-time Events
```javascript
// Risk alerts
socket.on('risk_alert', (alert) => {
  console.log('New risk alert:', alert);
});

// Shipment updates
socket.on('shipment_update', (shipment) => {
  console.log('Shipment updated:', shipment);
});

// Supplier status changes
socket.on('supplier_status', (supplier) => {
  console.log('Supplier status changed:', supplier);
});
```

## 📝 Error Handling

### Error Response Format
```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "field": "email",
    "message": "Invalid email format"
  },
  "code": "VALIDATION_ERROR"
}
```

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `429` - Rate Limited
- `500` - Internal Server Error

## 🚦 Rate Limiting

**Default Limits:**
- 1000 requests per hour per API key
- 100 requests per minute for search endpoints
- 10 requests per minute for file uploads

**Headers:**
```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640995200
```

## 📋 API Versioning

The API uses URL versioning:
- Current version: `v1`
- Deprecated versions are supported for 12 months
- Breaking changes require version increment

## 🔧 SDKs and Tools

### Python SDK
```python
from supply_chain_api import SupplyChainClient

client = SupplyChainClient(
    api_key='your-api-key',
    base_url='https://api.supplychain.example.com'
)

suppliers = client.suppliers.list(status='active')
```

### JavaScript SDK
```javascript
import { SupplyChainAPI } from '@supplychain/api-client';

const api = new SupplyChainAPI({
  apiKey: 'your-api-key',
  baseURL: 'https://api.supplychain.example.com'
});

const suppliers = await api.suppliers.list({ status: 'active' });
```

---

**Note**: This API documentation demonstrates enterprise-level API design, comprehensive error handling, real-time capabilities, and production-ready features required for the Application Developer position.
