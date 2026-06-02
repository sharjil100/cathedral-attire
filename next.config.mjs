/** @type {import('next').NextConfig} */
const nextConfig = {
  // We render hero/feature/product photography with plain <img> tags so we can
  // gracefully swap in labelled placeholders via onError (see SmartImage).
  // No next/image domains or optimization config is required for that approach.
  reactStrictMode: true,
};

export default nextConfig;
