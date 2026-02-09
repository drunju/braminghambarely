/** @type {import('next').NextConfig} */
const nextConfig = {
    // Explicitly set the root if needed, but usually just having the config helps.
    // Also, let's try to disable experimental features if any.
    experimental: {
        // If Turbopack is causing issues, we can try to disable it here or via CLI.
    },
};

export default nextConfig;
