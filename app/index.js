const http = require('http');
const wiki = require('./wiki');
const url = require('url');

const server = http.createServer(function(request, response) {
  const parsedUrl = url.parse(request.url, true);
  const path = parsedUrl.pathname;

  // Add CORS headers
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    response.writeHead(200);
    response.end();
    return;
  }

  // Health check endpoint
  if (path === '/health') {
    response.writeHead(200, {'Content-Type': 'application/json'});
    response.end(JSON.stringify({ status: 'healthy', timestamp: new Date().toISOString() }));
    return;
  }

  // API endpoint for wiki articles
  if (path === '/api/articles' && request.method === 'GET') {
    const articles = wiki.getAllArticles();
    response.writeHead(200, {'Content-Type': 'application/json'});
    response.end(JSON.stringify({ articles: articles }));
    return;
  }

  // API endpoint for search
  if (path === '/api/search' && request.method === 'GET') {
    const query = parsedUrl.query.q || '';
    const results = wiki.searchArticles(query);
    response.writeHead(200, {'Content-Type': 'application/json'});
    response.end(JSON.stringify({ results: results }));
    return;
  }

  // API endpoint for specific article
  if (path.startsWith('/api/article/') && request.method === 'GET') {
    const slug = path.replace('/api/article/', '');
    try {
      const article = wiki.getArticle(slug);
      response.writeHead(200, {'Content-Type': 'application/json'});
      response.end(JSON.stringify({ article: article }));
    } catch (error) {
      response.writeHead(404, {'Content-Type': 'application/json'});
      response.end(JSON.stringify({ error: error.message }));
    }
    return;
  }

  // Article view page
  if (path.startsWith('/article/') && request.method === 'GET') {
    const slug = path.replace('/article/', '');
    try {
      const article = wiki.getArticle(slug);
      const html = wiki.renderArticlePage(article);
      response.writeHead(200, {'Content-Type': 'text/html'});
      response.end(html);
    } catch (error) {
      response.writeHead(404, {'Content-Type': 'text/html'});
      response.end(wiki.render404Page());
    }
    return;
  }

  // Search results page
  if (path === '/search' && request.method === 'GET') {
    const query = parsedUrl.query.q || '';
    const results = wiki.searchArticles(query);
    const html = wiki.renderSearchPage(query, results);
    response.writeHead(200, {'Content-Type': 'text/html'});
    response.end(html);
    return;
  }

  // Home page
  if (path === '/' && request.method === 'GET') {
    const html = wiki.renderHomePage();
    response.writeHead(200, {'Content-Type': 'text/html'});
    response.end(html);
    return;
  }

  // 404 for all other routes
  response.writeHead(404, {'Content-Type': 'text/html'});
  response.end(wiki.render404Page());
});

const port = process.env.PORT || 3000;
const host = process.env.HOST || '0.0.0.0';

server.listen(port, host, () => {
  console.log(`Server listening at http://${host}:${port}`);
  console.log(`Health check available at http://${host}:${port}/health`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
  });
});
