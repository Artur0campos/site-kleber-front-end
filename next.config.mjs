/** @type {import('next').NextConfig} */
const remotePatterns = [
  {
    protocol: "https",
    hostname: "n8n-artur-strapi.wlpas2.easypanel.host",
  },
  {
    protocol: "https",
    hostname: "**.r2.dev",
  },
  {
    protocol: "https",
    hostname: "**.kleberfreitasadvocacia.com.br",
  },
  {
    protocol: "http",
    hostname: "localhost",
    port: "1337",
    pathname: "/uploads/**",
  },
];

if (process.env.NEXT_PUBLIC_MEDIA_HOSTNAME) {
  remotePatterns.push({
    protocol: "https",
    hostname: process.env.NEXT_PUBLIC_MEDIA_HOSTNAME,
  });
}

const nextConfig = {
  images: {
    remotePatterns,
    // Permite otimização de imagens de IPs privados (localhost) — usar apenas em dev
    dangerouslyAllowLocalIP: true,
  },
};

export default nextConfig;
