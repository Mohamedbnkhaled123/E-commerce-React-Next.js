/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        unoptimized: false,
    },
    // Note: In Next.js 15.5+, devIndicators cannot be fully disabled via config
    // We rely on CSS in globals.css to hide the dev button
    experimental: {
        optimizePackageImports: ['lucide-react'],
    },
};

module.exports = nextConfig;
