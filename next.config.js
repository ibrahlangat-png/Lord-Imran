/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // All imagery now ships locally from /public/images, so no remote
    // patterns are required. If real photography is later hosted on a
    // remote domain (e.g. a CMS or CDN), add it here, for example:
    // remotePatterns: [{ protocol: 'https', hostname: 'cdn.example.com' }]
  }
};

module.exports = nextConfig;
