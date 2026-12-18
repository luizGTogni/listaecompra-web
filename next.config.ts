import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

const nextConfig: NextConfig = {/* config options here */};

// The service worker itself (`src/app/sw.ts`), built into `public/sw.js`.
// Its own precache manifest (which build files exist, for the app to open
// with no network) needs the real webpack build graph, which Turbopack does
// not expose the same way — see `pnpm build`'s own `--webpack` flag in
// package.json, and the "Offline" section of CLAUDE.md for why.
const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
});

export default withSerwist(nextConfig);
