import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
        port: '',
        pathname: '/**',
      },
    ],
    domains: [
      "images.unsplash.com",
      "upload.wikimedia.org",
      "res.cloudinary.com",
      "ui-avatars.com",
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://shikshartgamifiedlms.onrender.com/api/:path*',
      },
    ];
  },
  env: {
    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: 'dehwygto0',
    NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET: 'Shikshart',
  },
};

export default nextConfig;
