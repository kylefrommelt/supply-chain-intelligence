# Supply Chain Intelligence Platform - Supplier Model

from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, Text, Boolean, JSON
from sqlalchemy.orm import relationship
from app import db

class Supplier(db.Model):
    """Supplier model for managing supplier information and performance metrics."""
    
    __tablename__ = 'suppliers'
    
    # Primary key
    id = Column(String(36), primary_key=True)
    
    # Basic Information
    name = Column(String(255), nullable=False, index=True)
    legal_name = Column(String(255))
    supplier_code = Column(String(50), unique=True, nullable=False, index=True)
    
    # Contact Information
    email = Column(String(255))
    phone = Column(String(50))
    website = Column(String(255))
    
    # Address Information
    address_line1 = Column(String(255))
    address_line2 = Column(String(255))
    city = Column(String(100))
    state_province = Column(String(100))
    postal_code = Column(String(20))
    country = Column(String(100), nullable=False, index=True)
    
    # Business Information
    industry = Column(String(100))
    business_type = Column(String(50))  # manufacturer, distributor, service_provider
    employee_count = Column(Integer)
    annual_revenue = Column(Float)
    
    # Supplier Status
    status = Column(String(20), default='active', index=True)  # active, inactive, suspended, under_review
    onboarding_date = Column(DateTime, default=datetime.utcnow)
    last_audit_date = Column(DateTime)
    next_audit_date = Column(DateTime)
    
    # Risk Assessment
    risk_score = Column(Float, default=0.0, index=True)  # 0-5 scale
    risk_category = Column(String(20), default='low')  # low, medium, high, critical
    risk_factors = Column(JSON)  # Store risk factors as JSON
    
    # Performance Metrics
    on_time_delivery_rate = Column(Float, default=0.0)  # Percentage
    quality_score = Column(Float, default=0.0)  # 0-100 scale
    cost_efficiency_score = Column(Float, default=0.0)  # 0-100 scale
    response_time_hours = Column(Float, default=0.0)
    
    # Financial Information
    payment_terms = Column(String(100))
    currency = Column(String(3), default='USD')
    credit_rating = Column(String(10))
    insurance_coverage = Column(Float)
    
    # Certifications and Compliance
    certifications = Column(JSON)  # ISO, quality certifications, etc.
    compliance_status = Column(String(20), default='compliant')
    sustainability_score = Column(Float, default=0.0)
    
    # Categories and Tags
    categories = Column(JSON)  # Product/service categories
    tags = Column(JSON)  # Custom tags for filtering
    
    # Relationship Management
    primary_contact_name = Column(String(255))
    primary_contact_email = Column(String(255))
    primary_contact_phone = Column(String(50))
    account_manager = Column(String(255))
    
    # System Fields
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    created_by = Column(String(255))
    updated_by = Column(String(255))
    
    # Soft Delete
    is_deleted = Column(Boolean, default=False)
    deleted_at = Column(DateTime)
    
    # Additional Notes
    notes = Column(Text)
    internal_notes = Column(Text)  # Internal use only
    
    # Relationships
    shipments = relationship("Shipment", back_populates="supplier", lazy='dynamic')
    risk_alerts = relationship("RiskAlert", back_populates="supplier", lazy='dynamic')
    
    def __init__(self, **kwargs):
        """Initialize supplier with default values."""
        super(Supplier, self).__init__(**kwargs)
        if not self.id:
            import uuid
            self.id = str(uuid.uuid4())
    
    def __repr__(self):
        return f'<Supplier {self.name}>'
    
    def to_dict(self):
        """Convert supplier object to dictionary for API responses."""
        return {
            'id': self.id,
            'name': self.name,
            'supplier_code': self.supplier_code,
            'email': self.email,
            'phone': self.phone,
            'website': self.website,
            'location': f"{self.city}, {self.country}" if self.city and self.country else self.country,
            'status': self.status,
            'risk_score': self.risk_score,
            'risk_category': self.risk_category,
            'performance': {
                'on_time_delivery': self.on_time_delivery_rate,
                'quality_score': self.quality_score,
                'cost_efficiency': self.cost_efficiency_score,
                'response_time_hours': self.response_time_hours
            },
            'categories': self.categories or [],
            'certifications': self.certifications or [],
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'last_audit_date': self.last_audit_date.isoformat() if self.last_audit_date else None,
            'primary_contact': {
                'name': self.primary_contact_name,
                'email': self.primary_contact_email,
                'phone': self.primary_contact_phone
            } if self.primary_contact_name else None
        }
    
    def calculate_risk_score(self):
        """Calculate risk score based on various factors."""
        # This is a simplified risk calculation
        # In production, this would be more sophisticated
        
        base_score = 1.0
        
        # Performance factors
        if self.on_time_delivery_rate < 90:
            base_score += 1.0
        if self.quality_score < 85:
            base_score += 0.5
        
        # Financial factors
        if self.credit_rating in ['C', 'D']:
            base_score += 1.5
        
        # Compliance factors
        if self.compliance_status != 'compliant':
            base_score += 1.0
        
        # Geographic factors (simplified)
        high_risk_countries = ['Country1', 'Country2']  # Example
        if self.country in high_risk_countries:
            base_score += 0.5
        
        # Cap at 5.0
        self.risk_score = min(base_score, 5.0)
        
        # Update risk category
        if self.risk_score < 2.0:
            self.risk_category = 'low'
        elif self.risk_score < 3.5:
            self.risk_category = 'medium'
        elif self.risk_score < 4.5:
            self.risk_category = 'high'
        else:
            self.risk_category = 'critical'
        
        return self.risk_score
    
    def update_performance_metrics(self, delivery_rate=None, quality_score=None, cost_efficiency=None):
        """Update performance metrics."""
        if delivery_rate is not None:
            self.on_time_delivery_rate = delivery_rate
        if quality_score is not None:
            self.quality_score = quality_score
        if cost_efficiency is not None:
            self.cost_efficiency_score = cost_efficiency
        
        # Recalculate risk score
        self.calculate_risk_score()
        self.updated_at = datetime.utcnow()
    
    @classmethod
    def get_by_code(cls, supplier_code):
        """Get supplier by supplier code."""
        return cls.query.filter_by(supplier_code=supplier_code, is_deleted=False).first()
    
    @classmethod
    def search(cls, query):
        """Search suppliers by name, code, or location."""
        search_term = f"%{query}%"
        return cls.query.filter(
            db.and_(
                cls.is_deleted == False,
                db.or_(
                    cls.name.ilike(search_term),
                    cls.supplier_code.ilike(search_term),
                    cls.city.ilike(search_term),
                    cls.country.ilike(search_term)
                )
            )
        ).all()
    
    @classmethod
    def get_high_risk_suppliers(cls, threshold=3.5):
        """Get suppliers with risk score above threshold."""
        return cls.query.filter(
            db.and_(
                cls.is_deleted == False,
                cls.risk_score >= threshold
            )
        ).order_by(cls.risk_score.desc()).all()
    
    def soft_delete(self):
        """Soft delete the supplier."""
        self.is_deleted = True
        self.deleted_at = datetime.utcnow()
        self.status = 'inactive'
