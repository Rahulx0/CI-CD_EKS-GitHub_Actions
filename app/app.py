#!/usr/bin/env python3

from flask import Flask, jsonify, render_template_string
from flask_cors import CORS
import os
import logging

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

WIKI_ARTICLES = [
    {
        "slug": "kubernetes-basics",
        "title": "Kubernetes Basics",
        "category": "Kubernetes",
        "tags": ["kubernetes", "containers", "orchestration"]
    },
    {
        "slug": "cicd-pipeline",
        "title": "CI/CD Pipeline Best Practices",
        "category": "CI/CD",
        "tags": ["cicd", "automation", "devops"]
    },
    {
        "slug": "docker-best-practices",
        "title": "Docker Best Practices",
        "category": "Docker",
        "tags": ["docker", "containers", "security"]
    }
]

@app.route("/")
def home():
    logger.info("Home page accessed")
    html = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>DevOps Wiki - Python Edition</title>
        <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 40px 20px; background: #f5f7fa; line-height: 1.6; }
            .container { max-width: 1200px; margin: 0 auto; }
            h1 { color: #667eea; font-size: 2.5rem; margin-bottom: 0.75rem; font-weight: 600; }
            .subtitle { color: #555; font-size: 1.1rem; margin-bottom: 2rem; }
            .articles { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.75rem; margin-top: 2rem; }
            .article-card { background: white; padding: 1.75rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); transition: transform 0.2s, box-shadow 0.2s; }
            .article-card:hover { transform: translateY(-4px); box-shadow: 0 6px 20px rgba(0,0,0,0.12); }
            .article-card h3 { color: #333; margin-bottom: 0.75rem; font-size: 1.25rem; font-weight: 600; line-height: 1.4; }
            .article-card p { color: #666; margin: 0.5rem 0; }
            .tags { display: flex; gap: 0.6rem; flex-wrap: wrap; margin-top: 1rem; }
            .tag { background: #e8eaf6; color: #667eea; padding: 5px 14px; border-radius: 14px; font-size: 0.85rem; font-weight: 500; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>DevOps Wiki</h1>
            <p class="subtitle">Python Edition - Your comprehensive guide to DevOps practices, tools, and workflows</p>
            <div class="articles">
                {% for article in articles %}
                <div class="article-card">
                    <h3>{{ article.title }}</h3>
                    <p><strong>Category:</strong> {{ article.category }}</p>
                    <div class="tags">
                        {% for tag in article.tags %}
                        <span class="tag">{{ tag }}</span>
                        {% endfor %}
                    </div>
                </div>
                {% endfor %}
            </div>
        </div>
    </body>
    </html>
    """
    return render_template_string(html, articles=WIKI_ARTICLES)

@app.route("/health")
def health():
    logger.info("Health check accessed")
    return jsonify({"status": "healthy", "app": "devops-wiki-python"})

@app.route("/api/articles")
def api_articles():
    logger.info("API articles endpoint accessed")
    return jsonify({"articles": WIKI_ARTICLES})

if __name__ == "__main__":
    host = os.getenv("FLASK_RUN_HOST", "0.0.0.0")
    port = int(os.getenv("FLASK_RUN_PORT", 5000))
    app.run(host=host, port=port, debug=True)
