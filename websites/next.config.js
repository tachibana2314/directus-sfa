/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self' http://localhost:8056 http://localhost:3000 http://directus:8055 http://nextjs:3000;",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
