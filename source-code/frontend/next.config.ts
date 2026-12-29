import type { NextConfig } from "next";

// @fix DEF-PLT-011: in a local run the API is another process on this machine
const LOCAL_API = /^http:\/\/127\.0\.0\.1:\d{1,5}$/;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // @fix DEF-PLT-011: the development server forwards /api; the browser's headers, Origin included, pass unchanged.
  // A production build forwards nothing: there the load balancer routes /api by path (HLD).
  async rewrites() {
    const api = process.env.API_ORIGIN;
    if (process.env.NODE_ENV === 'production' || !api) return [];
    if (!LOCAL_API.test(api)) throw new Error('API_ORIGIN must be an address of this machine, http://127.0.0.1:<port>');
    return [{ source: '/api/:path*', destination: `${api}/api/:path*` }];
  },
  // The session-ended page must not be stored by the browser or a cache (US-CUS02-009, AC-SEC-CUS-22-01).
  async headers() {
    return [{ source: '/ended', headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }] }];
  },
};

export default nextConfig;
