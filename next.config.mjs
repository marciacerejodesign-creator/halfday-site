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
    }];
  },
};
export default nextConfig;
