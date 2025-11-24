# DevOps Wiki - Setup Guide

## Quick Start

### Local Development

1. **Install dependencies:**
   ```bash
   cd app
   npm install
   ```

2. **Run the application:**
   ```bash
   npm start
   ```
   The wiki will be available at http://localhost:3000

3. **Run tests:**
   ```bash
   npm test
   ```

4. **Run linting:**
   ```bash
   npm run lint
   ```

### Docker Development

1. **Using Docker Compose:**
   ```bash
   docker-compose up --build
   ```
   Access the wiki at http://localhost:80

2. **Build Docker image manually:**
   ```bash
   cd app
   docker build -t devops-wiki:latest .
   docker run -p 3000:3000 devops-wiki:latest
   ```

### Python Flask Version

1. **Install dependencies:**
   ```bash
   cd app
   pip install -r requirements.txt
   ```

2. **Run the Flask app:**
   ```bash
   python app.py
   ```
   Access at http://localhost:5000

## Application Features

### Available Endpoints

- **GET /** - Home page with all wiki articles
- **GET /article/{slug}** - View specific article
- **GET /search?q={query}** - Search articles
- **GET /health** - Health check endpoint
- **GET /api/articles** - JSON API for all articles
- **GET /api/article/{slug}** - JSON API for specific article
- **GET /api/search?q={query}** - JSON API for search

### Wiki Articles

The wiki includes articles on:
- Kubernetes Basics
- CI/CD Pipeline Best Practices
- Docker Best Practices
- Terraform Infrastructure as Code
- Monitoring and Observability
- GitOps Workflow

## CI/CD Pipeline

### GitHub Actions Workflows

1. **CI Pipeline** (`.github/workflows/ci.yml`)
   - Runs on push/PR to main/develop
   - Tests on Node.js 18.x and 20.x
   - Runs linting and tests
   - Security scanning with Trivy
   - Uploads coverage to Codecov

2. **CD Pipeline** (`.github/workflows/cd.yml`)
   - Runs on push to main or version tags
   - Builds Docker image
   - Pushes to Amazon ECR
   - Deploys to EKS cluster

3. **E2E CI/CD Pipeline** (`.github/workflows/e2ecicd.yaml`)
   - Comprehensive pipeline with version management
   - Multi-environment deployment (dev/staging/prod)

### Required GitHub Secrets

- `AWS_ACCESS_KEY_ID` - AWS credentials
- `AWS_SECRET_ACCESS_KEY` - AWS credentials

### Environment Variables

- `AWS_REGION` - Default: us-west-2
- `ECR_REPOSITORY` - Default: calculator-app (update to devops-wiki if needed)
- `EKS_CLUSTER_NAME` - Default: e2ecicd-cluster

## Infrastructure

### Terraform

Deploy infrastructure:
```bash
cd terraform
terraform init
terraform plan
terraform apply
```

### Kubernetes with Kustomize

Deploy to different environments:

```bash
# Development
kubectl apply -k kustomize/overlays/dev

# Staging
kubectl apply -k kustomize/overlays/staging

# Production
kubectl apply -k kustomize/overlays/prod
```

## Testing

### Unit Tests

The project includes comprehensive tests:
- `calculator.test.js` - Legacy calculator module tests (8 tests)
- `wiki.test.js` - Wiki functionality tests (12 tests)

All tests achieve >90% code coverage.

### Running Tests

```bash
# Run all tests with coverage
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npx jest wiki.test.js
```

## Adding New Wiki Articles

To add new articles, edit `app/wiki.js` and add to the `articles` array:

```javascript
{
  slug: 'your-article-slug',
  title: 'Your Article Title',
  category: 'Category Name',
  content: `
# Your Article Title

Your markdown content here...
  `,
  tags: ['tag1', 'tag2', 'tag3']
}
```

Then add tests in `app/wiki.test.js` to maintain coverage.

## Security

- Docker images run as non-root user (UID 1001)
- Security scanning with Trivy
- Kubernetes security contexts enforced
- Read-only root filesystem in containers
- Health checks configured

## Monitoring

The application exposes a `/health` endpoint that returns:
```json
{
  "status": "healthy",
  "timestamp": "2024-11-24T10:00:00.000Z"
}
```

This is used by:
- Docker healthchecks
- Kubernetes liveness/readiness probes
- Load balancer health checks

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - See LICENSE file for details
