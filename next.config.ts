/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 750, 1080, 1920],
    imageSizes: [48, 96, 128, 256, 384],
    qualities: [70],
    minimumCacheTTL: 2678400, // 31 days

    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/james-merriman-travel-writer-logo.png", search: "" },
      { pathname: "/james-merriman-travel-writer-logo-grey.png", search: "" },
      { pathname: "/james-merriman-travel-writer-placeholder.jpg", search: "" },
    ],

    remotePatterns: [
      {
        protocol: "https",
        hostname: "imagedelivery.net",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  // ✅ ✅ ✅ THIS is the critical addition
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cross-Origin-Resource-Policy",
            value: "cross-origin",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  redirects: async () => {
    return [
      {
        source: "/licensing",
        destination: "/licencing",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
