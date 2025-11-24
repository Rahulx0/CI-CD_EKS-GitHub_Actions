// DevOps Wiki Module
const articles = [
  {
    slug: 'kubernetes-basics',
    title: 'Kubernetes Basics',
    category: 'Kubernetes',
    content: `
# Kubernetes Basics

Kubernetes (K8s) is an open-source container orchestration platform that automates deployment, scaling, and management of containerized applications.

## Core Concepts

### Pods
The smallest deployable unit in Kubernetes. A pod can contain one or more containers.

### Deployments
Manages the desired state of your application, handling rolling updates and rollbacks.

### Services
Exposes your application to network traffic, providing stable endpoints.

### Namespaces
Virtual clusters for organizing resources and implementing resource quotas.

## Common Commands

\`\`\`bash
kubectl get pods
kubectl apply -f deployment.yaml
kubectl logs <pod-name>
kubectl describe pod <pod-name>
\`\`\`
    `,
    tags: ['kubernetes', 'containers', 'orchestration']
  },
  {
    slug: 'cicd-pipeline',
    title: 'CI/CD Pipeline Best Practices',
    category: 'CI/CD',
    content: `
# CI/CD Pipeline Best Practices

Continuous Integration and Continuous Deployment (CI/CD) automates software delivery.

## Key Principles

### 1. Automate Everything
- Build automation
- Test automation
- Deployment automation
- Infrastructure provisioning

### 2. Fast Feedback
- Run tests early and often
- Fail fast on errors
- Provide clear error messages

### 3. Version Control
- Everything in Git
- Infrastructure as Code
- Configuration as Code

## Pipeline Stages

1. **Build** - Compile and package code
2. **Test** - Run unit, integration, and e2e tests
3. **Security Scan** - Check for vulnerabilities
4. **Deploy** - Push to environments
5. **Monitor** - Track application health
    `,
    tags: ['cicd', 'automation', 'devops']
  },
  {
    slug: 'docker-best-practices',
    title: 'Docker Best Practices',
    category: 'Docker',
    content: `
# Docker Best Practices

## Image Optimization

### Use Multi-Stage Builds
Reduce image size by separating build and runtime dependencies.

\`\`\`dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine
COPY --from=builder /app/node_modules ./node_modules
COPY . .
CMD ["node", "index.js"]
\`\`\`

### Use .dockerignore
Exclude unnecessary files from the build context.

### Run as Non-Root User
Improve security by avoiding root privileges.

\`\`\`dockerfile
RUN adduser -S appuser
USER appuser
\`\`\`

## Security

- Scan images for vulnerabilities
- Use official base images
- Keep images updated
- Minimize layers
    `,
    tags: ['docker', 'containers', 'security']
  },
  {
    slug: 'terraform-basics',
    title: 'Terraform Infrastructure as Code',
    category: 'Terraform',
    content: `
# Terraform Infrastructure as Code

Terraform enables you to define infrastructure using declarative configuration files.

## Core Workflow

1. **Write** - Define infrastructure in .tf files
2. **Plan** - Preview changes before applying
3. **Apply** - Create/update infrastructure
4. **Destroy** - Remove infrastructure when needed

## Basic Example

\`\`\`hcl
resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t3.micro"
  
  tags = {
    Name = "WebServer"
    Environment = "Production"
  }
}
\`\`\`

## Best Practices

- Use remote state storage (S3, Terraform Cloud)
- Implement state locking
- Use modules for reusability
- Version your Terraform code
- Use workspaces for environments
    `,
    tags: ['terraform', 'iac', 'aws']
  },
  {
    slug: 'monitoring-observability',
    title: 'Monitoring and Observability',
    category: 'Monitoring',
    content: `
# Monitoring and Observability

## Three Pillars

### 1. Metrics
Numerical measurements over time (CPU, memory, request rate).

### 2. Logs
Detailed event records for debugging and auditing.

### 3. Traces
Request flow through distributed systems.

## Popular Tools

- **Prometheus** - Metrics collection and alerting
- **Grafana** - Visualization and dashboards
- **ELK Stack** - Log aggregation and analysis
- **Jaeger** - Distributed tracing

## Key Metrics to Monitor

- Application response time
- Error rates
- Resource utilization
- Request throughput
- Database performance
    `,
    tags: ['monitoring', 'observability', 'prometheus']
  },
  {
    slug: 'gitops-workflow',
    title: 'GitOps Workflow',
    category: 'GitOps',
    content: `
# GitOps Workflow

GitOps uses Git as the single source of truth for declarative infrastructure and applications.

## Core Principles

1. **Declarative** - System state described declaratively
2. **Versioned** - All changes tracked in Git
3. **Automated** - Changes automatically applied
4. **Auditable** - Complete change history

## Tools

- **ArgoCD** - Kubernetes GitOps operator
- **Flux** - GitOps toolkit for Kubernetes
- **Jenkins X** - CI/CD with GitOps

## Benefits

- Improved security (no direct cluster access)
- Better collaboration (pull request workflow)
- Easy rollbacks (Git revert)
- Audit trail (Git history)
    `,
    tags: ['gitops', 'kubernetes', 'automation']
  }
];

function getAllArticles() {
  return articles.map(a => ({
    slug: a.slug,
    title: a.title,
    category: a.category,
    tags: a.tags
  }));
}

function getArticle(slug) {
  const article = articles.find(a => a.slug === slug);
  if (!article) {
    throw new Error('Article not found');
  }
  return article;
}

function searchArticles(query) {
  if (!query) return [];
  
  const lowerQuery = query.toLowerCase();
  return articles.filter(a => 
    a.title.toLowerCase().includes(lowerQuery) ||
    a.content.toLowerCase().includes(lowerQuery) ||
    a.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  ).map(a => ({
    slug: a.slug,
    title: a.title,
    category: a.category,
    tags: a.tags
  }));
}

function renderHomePage() {
  const categories = [...new Set(articles.map(a => a.category))];
  
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DevOps Wiki</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #f5f7fa;
    }
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 2.5rem 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    .header h1 { font-size: 2.5rem; margin-bottom: 0.75rem; font-weight: 600; }
    .header p { font-size: 1.1rem; opacity: 0.95; line-height: 1.5; }
    .search-box {
      background: white;
      padding: 2rem;
      margin: -40px auto 3rem;
      max-width: 800px;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }
    .search-box form { display: flex; gap: 10px; flex-wrap: wrap; }
    .search-box input {
      flex: 1;
      min-width: 250px;
      padding: 14px 20px;
      border: 2px solid #e0e0e0;
      border-radius: 6px;
      font-size: 1rem;
      transition: border-color 0.2s;
    }
    .search-box input:focus {
      outline: none;
      border-color: #667eea;
    }
    .search-box button {
      padding: 14px 32px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: background 0.2s;
    }
    .search-box button:hover { background: #5568d3; }
    .categories { margin: 2rem 0 4rem; }
    .category-section { margin-bottom: 3.5rem; }
    .category-section h2 {
      color: #667eea;
      margin-bottom: 1.5rem;
      padding-bottom: 0.75rem;
      border-bottom: 3px solid #667eea;
      font-size: 1.75rem;
      font-weight: 600;
    }
    .articles-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.75rem;
    }
    .article-card {
      background: white;
      padding: 1.75rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      transition: transform 0.2s, box-shadow 0.2s;
      text-decoration: none;
      color: inherit;
      display: flex;
      flex-direction: column;
      min-height: 140px;
    }
    .article-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.12);
    }
    .article-card h3 { 
      color: #333; 
      margin-bottom: 0.75rem; 
      font-size: 1.25rem;
      font-weight: 600;
      line-height: 1.4;
    }
    .article-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: auto;
      padding-top: 1rem;
    }
    .tag {
      background: #e8eaf6;
      color: #667eea;
      padding: 5px 14px;
      border-radius: 14px;
      font-size: 0.85rem;
      font-weight: 500;
    }
    .footer {
      background: #2d3748;
      color: white;
      text-align: center;
      padding: 2.5rem 0;
      margin-top: 5rem;
    }
    .footer p {
      margin: 0.5rem 0;
      line-height: 1.8;
    }
    .footer a {
      color: #a0aec0;
      text-decoration: none;
      transition: color 0.2s;
    }
    .footer a:hover {
      color: #cbd5e0;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="container">
      <h1>DevOps Wiki</h1>
      <p>Your comprehensive guide to DevOps practices, tools, and workflows</p>
    </div>
  </div>

  <div class="container">
    <div class="search-box">
      <form action="/search" method="GET">
        <input type="text" name="q" placeholder="Search articles, topics, or tags..." />
        <button type="submit">Search</button>
      </form>
    </div>

    <div class="categories">
      ${categories.map(category => `
        <div class="category-section">
          <h2>${category}</h2>
          <div class="articles-grid">
            ${articles.filter(a => a.category === category).map(article => `
              <a href="/article/${article.slug}" class="article-card">
                <h3>${article.title}</h3>
                <div class="article-tags">
                  ${article.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  </div>

  <div class="footer">
    <div class="container">
      <p>DevOps Wiki - Built with Node.js | Deployed on EKS</p>
      <p style="margin-top: 0.5rem; opacity: 0.8;">Health Check: <a href="/health" style="color: #a0aec0;">/health</a> | API: <a href="/api/articles" style="color: #a0aec0;">/api/articles</a></p>
    </div>
  </div>
</body>
</html>
  `;
}

function renderArticlePage(article) {
  // Simple markdown-like rendering
  let content = article.content
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/```(\w+)?\n([\s\S]+?)```/g, '<pre><code>$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>');
  
  content = '<p>' + content + '</p>';
  
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${article.title} - DevOps Wiki</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #f5f7fa;
    }
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.75rem 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    .header a { 
      color: white; 
      text-decoration: none; 
      opacity: 0.95;
      transition: opacity 0.2s;
    }
    .header a:hover { opacity: 1; }
    .container { max-width: 900px; margin: 0 auto; padding: 0 20px; }
    .article {
      background: white;
      padding: 3rem 3.5rem;
      margin: 2.5rem auto;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .article h1 { 
      color: #667eea; 
      margin-bottom: 1.5rem; 
      font-size: 2.5rem;
      font-weight: 600;
      line-height: 1.3;
    }
    .article h2 { 
      color: #333; 
      margin: 2.5rem 0 1.25rem; 
      font-size: 1.8rem;
      font-weight: 600;
      line-height: 1.4;
    }
    .article h3 { 
      color: #555; 
      margin: 2rem 0 1rem; 
      font-size: 1.35rem;
      font-weight: 600;
      line-height: 1.4;
    }
    .article p { 
      margin: 1.25rem 0; 
      line-height: 1.8;
      color: #444;
    }
    .article ul { 
      margin: 1.25rem 0 1.25rem 2.5rem; 
      line-height: 1.8;
    }
    .article li { 
      margin: 0.75rem 0;
      color: #444;
    }
    .article code {
      background: #f4f5f7;
      padding: 3px 8px;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
      font-size: 0.9em;
      color: #e83e8c;
    }
    .article pre {
      background: #2d3748;
      color: #e2e8f0;
      padding: 1.75rem;
      border-radius: 6px;
      overflow-x: auto;
      margin: 1.5rem 0;
      line-height: 1.6;
    }
    .article pre code {
      background: none;
      padding: 0;
      color: inherit;
    }
    .article-meta {
      display: flex;
      gap: 1rem;
      margin-bottom: 2.5rem;
      padding-bottom: 1.5rem;
      border-bottom: 2px solid #e8e8e8;
      flex-wrap: wrap;
      align-items: center;
    }
    .category-badge {
      background: #667eea;
      color: white;
      padding: 8px 18px;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 600;
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
    }
    .tag {
      background: #e8eaf6;
      color: #667eea;
      padding: 7px 15px;
      border-radius: 14px;
      font-size: 0.85rem;
      font-weight: 500;
    }
    .back-link {
      display: inline-block;
      margin-top: 2.5rem;
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.2s;
    }
    .back-link:hover { 
      color: #5568d3;
      text-decoration: underline; 
    }
    @media (max-width: 768px) {
      .article {
        padding: 2rem 1.5rem;
        margin: 1.5rem auto;
      }
      .article h1 { font-size: 2rem; }
      .article h2 { font-size: 1.5rem; }
      .article h3 { font-size: 1.2rem; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="container">
      <a href="/">← Back to Wiki Home</a>
    </div>
  </div>

  <div class="container">
    <div class="article">
      <h1>${article.title}</h1>
      <div class="article-meta">
        <span class="category-badge">${article.category}</span>
        <div class="tags">
          ${article.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </div>
      <div class="content">
        ${content}
      </div>
      <a href="/" class="back-link">← Back to all articles</a>
    </div>
  </div>
</body>
</html>
  `;
}

function renderSearchPage(query, results) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Search: ${query} - DevOps Wiki</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #f5f7fa;
    }
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.75rem 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    .header a { 
      color: white; 
      text-decoration: none; 
      opacity: 0.95;
      transition: opacity 0.2s;
    }
    .header a:hover { opacity: 1; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    .search-box {
      background: white;
      padding: 2rem;
      margin: 2.5rem auto;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .search-box form { display: flex; gap: 10px; flex-wrap: wrap; }
    .search-box input {
      flex: 1;
      min-width: 250px;
      padding: 14px 20px;
      border: 2px solid #e0e0e0;
      border-radius: 6px;
      font-size: 1rem;
      transition: border-color 0.2s;
    }
    .search-box input:focus {
      outline: none;
      border-color: #667eea;
    }
    .search-box button {
      padding: 14px 32px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: background 0.2s;
    }
    .search-box button:hover { background: #5568d3; }
    .results { margin: 2.5rem 0 4rem; }
    .results h2 { 
      margin-bottom: 2rem; 
      color: #333;
      font-size: 1.75rem;
      font-weight: 600;
    }
    .articles-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.75rem;
    }
    .article-card {
      background: white;
      padding: 1.75rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      transition: transform 0.2s, box-shadow 0.2s;
      text-decoration: none;
      color: inherit;
      display: flex;
      flex-direction: column;
      min-height: 140px;
    }
    .article-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.12);
    }
    .article-card h3 { 
      color: #333; 
      margin-bottom: 0.75rem;
      font-size: 1.25rem;
      font-weight: 600;
      line-height: 1.4;
    }
    .article-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin-top: auto;
      padding-top: 1rem;
    }
    .tag {
      background: #e8eaf6;
      color: #667eea;
      padding: 5px 14px;
      border-radius: 14px;
      font-size: 0.85rem;
      font-weight: 500;
    }
    .no-results {
      text-align: center;
      padding: 4rem 2rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .no-results h2 {
      color: #333;
      margin-bottom: 1rem;
      font-size: 1.5rem;
    }
    .no-results p {
      color: #666;
      font-size: 1rem;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="container">
      <a href="/">← Back to Wiki Home</a>
    </div>
  </div>

  <div class="container">
    <div class="search-box">
      <form action="/search" method="GET">
        <input type="text" name="q" value="${query}" placeholder="Search articles, topics, or tags..." />
        <button type="submit">Search</button>
      </form>
    </div>

    <div class="results">
      ${results.length > 0 ? `
        <h2>Found ${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"</h2>
        <div class="articles-grid">
          ${results.map(article => `
            <a href="/article/${article.slug}" class="article-card">
              <h3>${article.title}</h3>
              <div class="article-tags">
                ${article.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
              </div>
            </a>
          `).join('')}
        </div>
      ` : `
        <div class="no-results">
          <h2>No results found for "${query}"</h2>
          <p style="margin-top: 1rem; color: #666;">Try different keywords or browse all articles</p>
        </div>
      `}
    </div>
  </div>
</body>
</html>
  `;
}

function render404Page() {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>404 - Page Not Found</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-align: center;
    }
    .container { padding: 2rem; }
    h1 { font-size: 6rem; margin-bottom: 1rem; }
    p { font-size: 1.5rem; margin-bottom: 2rem; }
    a {
      display: inline-block;
      padding: 12px 30px;
      background: white;
      color: #667eea;
      text-decoration: none;
      border-radius: 6px;
      font-weight: 600;
    }
    a:hover { background: #f0f0f0; }
  </style>
</head>
<body>
  <div class="container">
    <h1>404</h1>
    <p>Page not found</p>
    <a href="/">Go back to Wiki Home</a>
  </div>
</body>
</html>
  `;
}

module.exports = {
  getAllArticles,
  getArticle,
  searchArticles,
  renderHomePage,
  renderArticlePage,
  renderSearchPage,
  render404Page
};
