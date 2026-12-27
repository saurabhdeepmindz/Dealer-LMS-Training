import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The session-ended page must not be stored by the browser or a cache (US-CUS02-009, AC-SEC-CUS-22-01).
  async headers() {
    return [{ source: '/ended', headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }] }];
  },
};

export default nextConfig;
