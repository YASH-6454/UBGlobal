/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    "/menu": ["./private/maajghar-menu/*.enc", "./private/maajghar-menu-hi/*.enc", "./private/maajghar-menu-mr/*.enc"],
    "/menu/pdf": ["./private/maajghar-menu/*.enc", "./private/maajghar-menu-hi/*.enc", "./private/maajghar-menu-mr/*.enc"],
  },
  images: {
    qualities: [75, 85, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
