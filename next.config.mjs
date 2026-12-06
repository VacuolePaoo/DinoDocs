import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'dinoimg.236668.xyz',
      },
    ],
    // 本机 DNS 把该域名解析为私有 IP(代理工具的 fake-ip 模式)，放行以允许优化器拉取
    dangerouslyAllowLocalIP: true,
  },
  async rewrites() {
    return [
      {
        source: '/umami/send',
        destination: 'https://umami.api.236668.xyz/api/send',
      },
      {
        source: '/notes/:path*.md',
        destination: '/llms.mdx/notes/notes/:path*',
      },
      {
        source: '/docs/:path*.md',
        destination: '/llms.mdx/docs/:path*',
      },
    ];
  },
  serverExternalPackages: ['@takumi-rs/core'],
};

export default withMDX(config);
