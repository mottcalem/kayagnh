export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/_next/', '/api/'],
    },
    sitemap: 'https://kayagnhlondon.com/sitemap.xml',
    host: 'https://kayagnhlondon.com',
  };
}
