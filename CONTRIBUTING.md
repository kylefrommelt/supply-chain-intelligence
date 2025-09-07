# Contributing to Supply Chain Intelligence Platform

##  Overview



##  Development Philosophy

This project follows **senior engineer principles**:
- **Production-first mindset**: Every change should be production-ready
- **Minimal, contained changes**: Avoid over-engineering and scope creep
- **Comprehensive testing**: All code must be thoroughly tested
- **Security by design**: Security considerations in every decision
- **Documentation-driven**: Code should be self-documenting with clear intent

##  Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+
- AWS CLI (for deployment)

### Development Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/supply-chain-intelligence
cd supply-chain-intelligence

# Start development environment
docker-compose up -d

# Install backend dependencies
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Install frontend dependencies
cd ../frontend
npm install

# Run tests
npm test
cd ../backend
pytest
```

##  Contribution Guidelines

### Code Standards

#### Python (Backend)
- **Style**: Follow PEP 8 with Black formatting
- **Type Hints**: All functions must have type annotations
- **Docstrings**: Use Google-style docstrings
- **Testing**: Minimum 90% code coverage
- **Security**: Use bandit for security scanning

```python
def calculate_risk_score(
    supplier: Supplier, 
    factors: List[RiskFactor]
) -> float:
    """Calculate risk score for a supplier based on various factors.
    
    Args:
        supplier: The supplier object to evaluate
        factors: List of risk factors to consider
        
    Returns:
        Risk score between 0.0 and 5.0
        
    Raises:
        ValueError: If supplier data is invalid
    """
    pass
```

#### TypeScript (Frontend)
- **Style**: Use Prettier with ESLint
- **Types**: Strict TypeScript, no `any` types
- **Components**: Functional components with hooks
- **Testing**: React Testing Library + Jest
- **Accessibility**: WCAG 2.1 AA compliance

```typescript
interface SupplierCardProps {
  supplier: Supplier;
  onEdit: (id: string) => void;
  onDelete: (id: string) => Promise<void>;
}

const SupplierCard: React.FC<SupplierCardProps> = ({
  supplier,
  onEdit,
  onDelete
}) => {
  // Component implementation
};
```

### Git Workflow

#### Branch Naming
- `feature/ISSUE-123-add-supplier-analytics`
- `bugfix/ISSUE-456-fix-risk-calculation`
- `hotfix/ISSUE-789-security-patch`
- `docs/update-api-documentation`

#### Commit Messages
Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(suppliers): add risk score calculation algorithm

- Implement multi-factor risk assessment
- Add geopolitical risk weighting
- Include performance history analysis
- Update supplier model with new fields

Closes #123
```

#### Pull Request Process

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/ISSUE-123-description
   ```

2. **Make Changes Following Standards**
   - Write tests first (TDD approach)
   - Implement minimal, focused changes
   - Update documentation as needed

3. **Run Quality Checks**
   ```bash
   # Backend checks
   cd backend
   black . --check
   flake8 .
   mypy .
   bandit -r .
   pytest --cov=app --cov-min=90

   # Frontend checks
   cd frontend
   npm run lint
   npm run type-check
   npm test -- --coverage --watchAll=false
   ```

4. **Create Pull Request**
   - Use the PR template
   - Include screenshots for UI changes
   - Reference related issues
   - Request review from code owners

#### Pull Request Template
```markdown
## Description
Brief description of changes and motivation.

## Type of Change
- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed
- [ ] Security scan passed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No new warnings introduced
- [ ] Tests added/updated as needed

## Screenshots (if applicable)

## Related Issues
Closes #123
```

##  Testing Standards

### Backend Testing
```python
# Unit Test Example
def test_calculate_risk_score():
    """Test risk score calculation with various scenarios."""
    supplier = SupplierFactory.create(
        on_time_delivery_rate=95.0,
        quality_score=88.0
    )
    
    risk_score = supplier.calculate_risk_score()
    
    assert 0.0 <= risk_score <= 5.0
    assert risk_score < 3.0  # Should be low risk

# Integration Test Example
def test_supplier_api_create(client, auth_headers):
    """Test supplier creation via API."""
    data = {
        'name': 'Test Supplier',
        'supplier_code': 'TEST001',
        'country': 'USA'
    }
    
    response = client.post('/api/suppliers', 
                          json=data, 
                          headers=auth_headers)
    
    assert response.status_code == 201
    assert response.json['data']['name'] == 'Test Supplier'
```

### Frontend Testing
```typescript
// Component Test Example
describe('SupplierCard', () => {
  it('displays supplier information correctly', () => {
    const mockSupplier: Supplier = {
      id: '1',
      name: 'Test Supplier',
      riskScore: 2.5,
      status: 'active'
    };

    render(<SupplierCard supplier={mockSupplier} />);

    expect(screen.getByText('Test Supplier')).toBeInTheDocument();
    expect(screen.getByText('2.5')).toBeInTheDocument();
  });

  it('calls onEdit when edit button is clicked', async () => {
    const mockOnEdit = jest.fn();
    
    render(<SupplierCard supplier={mockSupplier} onEdit={mockOnEdit} />);
    
    await user.click(screen.getByRole('button', { name: /edit/i }));
    
    expect(mockOnEdit).toHaveBeenCalledWith('1');
  });
});
```

##  Security Guidelines

### Security Checklist
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS prevention (output encoding)
- [ ] CSRF protection enabled
- [ ] Authentication required for sensitive operations
- [ ] Authorization checks implemented
- [ ] Secrets not committed to repository
- [ ] Dependencies regularly updated
- [ ] Security headers configured

### Secure Coding Practices
```python
#  Good: Parameterized query
def get_supplier_by_code(supplier_code: str) -> Optional[Supplier]:
    return db.session.query(Supplier).filter(
        Supplier.supplier_code == supplier_code
    ).first()

#  Bad: String concatenation (SQL injection risk)
def get_supplier_by_code_bad(supplier_code: str) -> Optional[Supplier]:
    query = f"SELECT * FROM suppliers WHERE supplier_code = '{supplier_code}'"
    return db.session.execute(query).first()
```

##  Performance Guidelines

### Backend Performance
- Database queries must be optimized with proper indexes
- API responses should be under 200ms for 95th percentile
- Use caching for frequently accessed data
- Implement pagination for large datasets
- Monitor memory usage and prevent leaks

### Frontend Performance
- Bundle size should be under 1MB gzipped
- First Contentful Paint under 1.5s
- Largest Contentful Paint under 2.5s
- Use React.memo and useMemo for expensive operations
- Implement virtual scrolling for large lists

## 📚 Documentation Standards

### Code Documentation
- All public functions must have docstrings
- Complex algorithms need inline comments
- API endpoints must be documented in OpenAPI format
- Database schema changes require migration documentation

### Architecture Documentation
- Update architecture diagrams for structural changes
- Document design decisions and trade-offs
- Maintain deployment and operational guides
- Keep API documentation current

##  Release Process

### Version Management
- Follow [Semantic Versioning](https://semver.org/)
- MAJOR: Breaking changes
- MINOR: New features (backward compatible)
- PATCH: Bug fixes (backward compatible)

### Release Checklist
- [ ] All tests passing
- [ ] Security scan completed
- [ ] Performance benchmarks met
- [ ] Documentation updated
- [ ] Migration scripts tested
- [ ] Rollback plan prepared
- [ ] Monitoring alerts configured

##  Code Review Guidelines

### As a Reviewer
- Focus on correctness, security, and maintainability
- Provide constructive feedback with examples
- Approve only when confident in production readiness
- Check for proper error handling and edge cases

### As an Author
- Respond to feedback professionally
- Make requested changes or explain why not
- Keep PRs focused and reasonably sized
- Test thoroughly before requesting review

##  Getting Help

### Resources
- **Documentation**: Check `/docs` directory first
- **Issues**: Search existing issues before creating new ones
- **Discussions**: Use GitHub Discussions for questions
- **Slack**: Join our development channel (if applicable)

### Issue Templates
Use appropriate issue templates:
- Bug Report
- Feature Request
- Security Vulnerability
- Documentation Update

##  Recognition

Contributors who consistently follow these guidelines and make valuable contributions will be:
- Added to the contributors list
- Invited to code review sessions
- Considered for maintainer status
- Recognized in release notes
