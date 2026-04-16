export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const hostname = url.hostname;
    
    // Map subdomain to directory
    const MAP = {
      'mc': 'mc', 'content': 'content', 'status': 'status',
      'bio': 'bio', 'vkg': 'vkg', 'skills': 'skills',
      'home': 'portal', 'www': 'portal',
      'dashboard': 'dashboard', 'fleet': 'fleet',
      'abtest': 'abtest', 'prep': 'prep', 'habits': 'habits',
      'metaphor': 'metaphor', 'capsule': 'capsule', 'brief': 'brief',
      'quiz': 'quiz', 'triage': 'triage', 'optimize': 'optimize',
      'ops': 'ops', 'atf': 'atf', 'voice': 'voice',
    };
    
    // Extract subdomain
    let sub = hostname.split('.')[0];
    // For pages.dev preview URLs like cfc6e28e.ehad-platform.pages.dev, default to portal
    const dir = MAP[sub] || 'portal';
    
    let pathname = url.pathname;
    if (pathname === '/' || pathname === '') pathname = '/index.html';
    
    // Build the asset path
    const assetPath = `/${dir}${pathname}`;
    const assetUrl = new URL(assetPath, url.origin);
    
    let response = await env.ASSETS.fetch(new Request(assetUrl, request));
    
    if (response.status === 404 && !pathname.includes('.')) {
      // Try with .html extension
      const htmlUrl = new URL(`/${dir}${pathname}.html`, url.origin);
      response = await env.ASSETS.fetch(new Request(htmlUrl, request));
    }
    
    if (response.status === 404) {
      // Fallback to index.html for SPA
      const indexUrl = new URL(`/${dir}/index.html`, url.origin);
      response = await env.ASSETS.fetch(new Request(indexUrl, request));
    }
    
    return response;
  }
};
