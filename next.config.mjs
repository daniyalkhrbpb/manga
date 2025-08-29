// next.config.mjs (修正后)

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // 这是我们为 UI 资源（如Logo）新增的域名
      { hostname: 'css99tel.cdndm5.com' },

      // 下面这些是之前为漫画封面添加的域名，需要保留
      { hostname: 'mhfm1cnc.cdndm5.com' },
      { hostname: 'mhfm2cnc.cdndm5.com' },
      { hostname: 'mhfm3cnc.cdndm5.com' },
      { hostname: 'mhfm4cnc.cdndm5.com' },
      { hostname: 'mhfm5cnc.cdndm5.com' },
      { hostname: 'mhfm6cnc.cdndm5.com' },
      { hostname: 'mhfm7cnc.cdndm5.com' },
      { hostname: 'mhfm8cnc.cdndm5.com' },
      { hostname: 'mhfm9cnc.cdndm5.com' },
    ],
  },
};

export default nextConfig;