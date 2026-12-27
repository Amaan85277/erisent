/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Photos are resized ahead of time by scripts/build-photos.mjs, not on request
    loader: 'custom',
    loaderFile: './lib/photoLoader.ts',
    imageSizes: [160, 320],
    deviceSizes: [640, 960, 1280, 1920],
  },
  async headers() {
    return [
      {
        source: '/photos/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
}

module.exports = nextConfig
