/** @type {import('next').NextConfig} */
const nextConfig = {
  output: undefined,

  // Configuración de imágenes (agregado)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hvqao2ayj8txzhdp.public.blob.vercel-storage.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      }
    ],
    // Optimizaciones para memoria
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/webp'],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  experimental: {
    serverComponentsExternalPackages: ['axios'],
    // Optimizaciones experimentales para memoria
    optimizeCss: false, // Desactivar si da problemas
    optimizePackageImports: ['@thirdweb-dev/react', '@google/model-viewer'],
  },

  // Configuración de webpack para memoria
  webpack: (config, { isServer, dev }) => {
    // Optimizaciones para desarrollo
    if (dev && !isServer) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: ['**/node_modules', '**/.next', '**/public'],
      }
    }
    
    // Limitar el tamaño de los bundles
    config.optimization = {
      ...config.optimization,
      minimize: !dev,
      splitChunks: {
        chunks: 'all',
        minSize: 20000,
        maxSize: 244000,
        cacheGroups: {
          // Separar librerías grandes
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 10,
          },
          // Separar thirdweb
          thirdweb: {
            test: /[\\/]node_modules[\\/]@thirdweb-dev[\\/]/,
            name: 'thirdweb',
            chunks: 'all',
            priority: 20,
          },
        },
      },
    }

    return config
  },

  // Compresión para producción
  compress: true,

  // Limitar el tamaño de las páginas
  maxDuration: 60,

  // Headers CSP (tu configuración existente)
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src * 'self' 'unsafe-inline' 'unsafe-eval' data: blob:; " +
              "script-src * 'self' 'unsafe-inline' 'unsafe-eval' data: blob:; " +
              "connect-src * 'self' 'unsafe-inline' data: blob:; " +
              "img-src * 'self' data: blob:; " +
              "style-src * 'self' 'unsafe-inline' blob:; " +
              "font-src * 'self' data: blob:; " +
              "frame-src *; " +
              "media-src *; ",
          },
        ],
      },
    ];
  },
};

export default nextConfig;