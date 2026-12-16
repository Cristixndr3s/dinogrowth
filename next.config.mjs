/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['192.168.1.21'],
  // /servicios no tiene página propia: los servicios viven en la sección #servicios del inicio.
  async redirects() {
    return [{ source: '/servicios', destination: '/#servicios', permanent: true }]
  },
}

export default nextConfig
