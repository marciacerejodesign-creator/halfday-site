/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Put title, description and social tags in <head> for every visitor. By default
  // Next streams them into <body> on dynamic pages, where some SEO tools miss them.
  htmlLimitedBots: /.*/,
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      ],
    }, {
      // Previews (staging.halfday.marciacerejo.me and friends) stay out of search results.
      // Cloudflare only adds this header on workers.dev previews, not on custom domains.
      source: '/:path*',
      missing: [{ type: 'host', value: 'halfday.marciacerejo.me' }],
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    }];
  },
};
export default nextConfig;
