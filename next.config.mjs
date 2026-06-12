import withSerwistInit from '@serwist/next';

const withSerwist = withSerwistInit({
  swSrc: 'public/sw.ts',
  swDest: 'public/sw.js',
  reloadOnOnline: true,
});

const config = withSerwist({
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'gateway.pinata.cloud' },
      { protocol: 'https', hostname: '**.infura-ipfs.io' },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
  webpack: (config) => {
    config.resolve.fallback = { fs: false, net: false, tls: false, '@react-native-async-storage/async-storage': false };
    return config;
  },
});

export default config;
