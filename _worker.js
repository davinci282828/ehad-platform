export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const hostname = url.hostname;
    
    const MAP = {
      'mc': 'mc', 'content': 'content', 'status': 'status',
      'bio': 'bio', 'vkg': 'vkg', 'skills': 'skills',
      'home': 'portal', 'www': 'portal', 'ehad': 'portal',
      'dashboard': 'dashboard', 'fleet': 'fleet',
      'abtest': 'abtest', 'prep': 'prep', 'habits': 'habits',
      'metaphor': 'metaphor', 'capsule': 'capsule', 'brief': 'brief',
      'quiz': 'quiz', 'triage': 'triage', 'optimize': 'optimize',
      'ops': 'ops', 'atf': 'atf', 'voice': 'voice',
    };
    
    let sub = hostname.split('.')[0];
    const dir = MAP[sub] || 'portal';
    
    let pathname = url.pathname;
    if (pathname === '/' || pathname === '') {
      const indexUrl = new URL(`/${dir}/index.html`, url.origin);
      return env.ASSETS.fetch(new Request(indexUrl, {
        headers: request.headers,
        method: request.method,
      }));
    }
    
    // Serve static assets (CSS, JS, JSON, SVG, images)
    const assetUrl = new URL(`/${dir}${pathname}`, url.origin);
    let response = await env.ASSETS.fetch(new Request(assetUrl, {
      headers: request.headers,
      method: request.method,
    }));
    
    if (response.status === 404) {
      // Fallback to index.html for SPA routing
      const fallback = new URL(`/${dir}/index.html`, url.origin);
      response = await env.ASSETS.fetch(new Request(fallback, {
        headers: request.headers,
        method: request.method,
      }));
    }
    
    return response;
  }
};
