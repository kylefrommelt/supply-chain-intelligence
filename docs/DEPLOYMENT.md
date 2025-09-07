# Supply Chain Intelligence Platform - Deployment Guide

## 🚀 Deployment Overview

This guide covers deploying the Supply Chain Intelligence Platform to AWS using Infrastructure as Code (CloudFormation) and CI/CD pipelines (GitHub Actions).

## 📋 Prerequisites

### Required Tools
- AWS CLI v2.x
- Docker 20.x+
- Node.js 18.x+
- Python 3.11+
- Git

### AWS Requirements
- AWS Account with appropriate permissions
- IAM user with programmatic access
- Key pair for EC2 instances
- Domain name (optional, for custom SSL)

### Required AWS Permissions
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "cloudformation:*",
                "ec2:*",
                "rds:*",
                "s3:*",
                "cloudfront:*",
                "ecs:*",
                "ecr:*",
                "iam:*",
                "logs:*",
                "elasticloadbalancing:*"
            ],
            "Resource": "*"
        }
    ]
}
```

## 🏗️ Infrastructure Deployment

### 1. Manual Deployment

#### Step 1: Configure AWS CLI
```bash
aws configure
# Enter your AWS Access Key ID, Secret Access Key, and region
```

#### Step 2: Deploy Infrastructure
```bash
cd infrastructure
chmod +x deploy.sh
./deploy.sh deploy
```

#### Step 3: Verify Deployment
```bash
./deploy.sh outputs
```

### 2. Automated Deployment via GitHub Actions

#### Step 1: Set up GitHub Secrets
Navigate to your GitHub repository → Settings → Secrets and variables → Actions

Add the following secrets:
```
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
DB_PASSWORD=secure_database_password
S3_BUCKET_NAME=your-s3-bucket-name
CLOUDFRONT_DISTRIBUTION_ID=your_distribution_id
PRODUCTION_URL=https://your-domain.com
SLACK_WEBHOOK_URL=your_slack_webhook (optional)
```

#### Step 2: Trigger Deployment
Push to the `main` branch to trigger automatic deployment:
```bash
git push origin main
```

## 🐳 Local Development Setup

### Using Docker Compose
```bash
# Clone the repository
git clone https://github.com/yourusername/supply-chain-intelligence
cd supply-chain-intelligence

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Manual Setup

#### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Set environment variables
export DATABASE_URL=postgresql://scadmin:password@localhost:5432/supply_chain_dev
export REDIS_URL=redis://localhost:6379/0
export FLASK_ENV=development

# Run the application
python run.py
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```bash
# Database
DATABASE_URL=postgresql://username:password@host:port/database
REDIS_URL=redis://host:port/db

# Security
SECRET_KEY=your-secret-key
JWT_SECRET_KEY=your-jwt-secret

# AWS (for production)
AWS_REGION=us-east-1
S3_BUCKET=your-bucket-name

# External APIs
WEATHER_API_KEY=your-weather-api-key
NEWS_API_KEY=your-news-api-key
```

#### Frontend (.env)
```bash
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_WS_URL=http://localhost:5000
```

## 📊 Monitoring and Logging

### Application Monitoring
- **Health Checks**: `/api/health`, `/api/health/ready`, `/api/health/live`
- **Metrics**: Prometheus metrics at `/metrics`
- **Logs**: Structured logging with JSON format

### Infrastructure Monitoring
- **CloudWatch**: AWS native monitoring
- **Grafana**: Custom dashboards (included in docker-compose)
- **Prometheus**: Metrics collection (included in docker-compose)

### Accessing Monitoring Tools
```bash
# Grafana Dashboard
http://localhost:3001
# Username: admin, Password: admin

# Prometheus
http://localhost:9090

# pgAdmin (Database Management)
http://localhost:5050
# Email: admin@supplychain.com, Password: admin
```

## 🔒 Security Considerations

### Production Security Checklist
- [ ] Use strong, unique passwords for all services
- [ ] Enable SSL/TLS certificates
- [ ] Configure WAF rules
- [ ] Set up VPC with private subnets
- [ ] Enable database encryption at rest
- [ ] Configure security groups with minimal access
- [ ] Enable CloudTrail for audit logging
- [ ] Set up backup and disaster recovery

### Security Groups Configuration
```yaml
# Application Load Balancer
- Port 80 (HTTP) - 0.0.0.0/0
- Port 443 (HTTPS) - 0.0.0.0/0

# Web Servers
- Port 80 - ALB Security Group only
- Port 443 - ALB Security Group only
- Port 22 - VPC CIDR only

# Database
- Port 5432 - Web Server Security Group only
```

## 🚨 Troubleshooting

### Common Issues

#### Database Connection Issues
```bash
# Check database status
docker-compose ps postgres

# View database logs
docker-compose logs postgres

# Connect to database
docker-compose exec postgres psql -U scadmin -d supply_chain_dev
```

#### Application Startup Issues
```bash
# Check backend logs
docker-compose logs backend

# Check if all services are healthy
docker-compose ps
```

#### Frontend Build Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Performance Optimization

#### Database Optimization
- Enable connection pooling
- Add appropriate indexes
- Configure query optimization
- Set up read replicas for scaling

#### Application Optimization
- Enable Redis caching
- Configure CDN for static assets
- Implement API rate limiting
- Use compression middleware

## 📈 Scaling Considerations

### Horizontal Scaling
- Use ECS with auto-scaling groups
- Implement load balancing
- Set up multiple availability zones
- Configure database read replicas

### Vertical Scaling
- Monitor resource usage
- Adjust instance sizes based on demand
- Optimize database configuration
- Tune application performance

## 🔄 Backup and Recovery

### Database Backups
```bash
# Manual backup
docker-compose exec postgres pg_dump -U scadmin supply_chain_dev > backup.sql

# Restore from backup
docker-compose exec -T postgres psql -U scadmin supply_chain_dev < backup.sql
```

### Automated Backups
- RDS automated backups (7-day retention)
- S3 versioning for static assets
- ECS task definition versioning
- Infrastructure as Code in Git

## 📞 Support and Maintenance

### Regular Maintenance Tasks
- [ ] Update dependencies monthly
- [ ] Review security patches
- [ ] Monitor performance metrics
- [ ] Check backup integrity
- [ ] Review access logs
- [ ] Update documentation

### Getting Help
- Check application logs first
- Review CloudWatch metrics
- Consult this documentation
- Check GitHub issues
- Contact the development team

---

**Note**: This deployment guide demonstrates enterprise-level DevOps practices including Infrastructure as Code, CI/CD pipelines, monitoring, and security best practices required for the Application Developer position.
