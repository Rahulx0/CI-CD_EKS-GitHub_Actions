const wiki = require('./wiki');

describe('Wiki Module', () => {
  test('getAllArticles returns array of articles', () => {
    const articles = wiki.getAllArticles();
    expect(Array.isArray(articles)).toBe(true);
    expect(articles.length).toBeGreaterThan(0);
    expect(articles[0]).toHaveProperty('slug');
    expect(articles[0]).toHaveProperty('title');
    expect(articles[0]).toHaveProperty('category');
  });

  test('getArticle returns specific article by slug', () => {
    const article = wiki.getArticle('kubernetes-basics');
    expect(article).toBeDefined();
    expect(article.title).toBe('Kubernetes Basics');
    expect(article.category).toBe('Kubernetes');
  });

  test('getArticle throws error for non-existent article', () => {
    expect(() => wiki.getArticle('non-existent')).toThrow('Article not found');
  });

  test('searchArticles returns empty array for empty query', () => {
    const results = wiki.searchArticles('');
    expect(results).toEqual([]);
  });

  test('searchArticles finds articles by title', () => {
    const results = wiki.searchArticles('kubernetes');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].title).toContain('Kubernetes');
  });

  test('searchArticles finds articles by tag', () => {
    const results = wiki.searchArticles('docker');
    expect(results.length).toBeGreaterThan(0);
  });

  test('searchArticles is case insensitive', () => {
    const results = wiki.searchArticles('KUBERNETES');
    expect(results.length).toBeGreaterThan(0);
  });

  test('renderHomePage returns HTML string', () => {
    const html = wiki.renderHomePage();
    expect(typeof html).toBe('string');
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('DevOps Wiki');
  });

  test('renderArticlePage returns HTML with article content', () => {
    const article = wiki.getArticle('kubernetes-basics');
    const html = wiki.renderArticlePage(article);
    expect(typeof html).toBe('string');
    expect(html).toContain('Kubernetes Basics');
    expect(html).toContain('<!DOCTYPE html>');
  });

  test('renderSearchPage returns HTML with search results', () => {
    const results = wiki.searchArticles('kubernetes');
    const html = wiki.renderSearchPage('kubernetes', results);
    expect(typeof html).toBe('string');
    expect(html).toContain('kubernetes');
    expect(html).toContain('<!DOCTYPE html>');
  });

  test('renderSearchPage handles no results', () => {
    const html = wiki.renderSearchPage('nonexistentquery', []);
    expect(html).toContain('No results found');
  });

  test('render404Page returns HTML', () => {
    const html = wiki.render404Page();
    expect(typeof html).toBe('string');
    expect(html).toContain('404');
    expect(html).toContain('<!DOCTYPE html>');
  });
});
