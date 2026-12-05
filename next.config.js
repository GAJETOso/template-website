/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Cloudflare Workers has no built-in image optimiser.
    unoptimized: true,
  },
};

module.exports = nextConfig;

// Lets `next dev` use Cloudflare bindings (env vars, KV, etc.).
if (process.env.NODE_ENV === "development") {
  import("@opennextjs/cloudflare")
    .then(({ initOpenNextCloudflareForDev }) => initOpenNextCloudflareForDev())
    .catch(() => {});
}
