// Cloudflare Pages worker — hostname-based subdirectory routing
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const hostname = url.hostname;
    
    // Extract subdomain: content.ehad.ai → content
    const sub = hostname.replace('.ehad.ai', '').replace('.pages.dev', '');
    
    // Map subdomains to directories
    const MAP = {
      'mc': 'mc',
      'content': 'content',
      'status': 'status',
      'bio': 'bio',
      'vkg': 'vkg',
      'skills': 'skills',
      'home': 'portal',
      'www': 'portal',
      'ehad': 'portal',
      'dashboard': 'dashboard',
      'fleet': 'fleet',
      'abtest': 'abtest',
      'prep': 'prep',
      'habits': 'habits',
      'metaphor': 'metaphor',
      'capsule': 'capsule',
      'brief': 'brief',
      'quiz': 'quiz',
      'triage': 'triage',
      'optimize': 'optimize',
      'ops': 'ops',
      'atf': 'atf',
      'voice': 'voice',
    };
    
    const dir = MAP[sub] || 'portal';
    
    // Rewrite the path to include the subdomain directory
    let path = url.pathname;
    if (path === '/') path = '/index.html';
    
    // Serve from the subdirectory
    const assetUrl = new URL(`/${dir}${path}`, url.origin);
    
    // Try to fetch from Pages assets
    const response = await env.ASSETS.fetch(new Request(assetUrl, request));
    
    if (response.status === 404) {
      // Fallback: try index.html for SPA routing
      const fallbackUrl = new URL(`/${dir}/index.html`, url.origin);
      return env.ASSETS.fetch(new Request(fallbackUrl, request));
    }
    
    return response;
  }
};
