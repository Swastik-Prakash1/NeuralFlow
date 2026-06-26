/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Optional: Disable image optimization since we are exporting statically (though we aren't using next/image anyway)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
