import { useEffect } from 'react';

const token = import.meta.env.VITE_CF_ANALYTICS_TOKEN;

function CloudflareAnalytics() {
  useEffect(() => {
    if (!import.meta.env.PROD || !token) return;

    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    script.setAttribute('data-cf-beacon', JSON.stringify({ token }));
    document.head.appendChild(script);

    return () => script.remove();
  }, []);

  return null;
}

export default CloudflareAnalytics;
