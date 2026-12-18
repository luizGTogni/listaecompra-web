"use client";

import { SerwistProvider } from "@serwist/next/react";

// Registers `public/sw.js`. Disabled outside production: `defaultCache`
// (`src/app/sw.ts`) is a no-op there anyway (see its own comment), and a
// stale worker from a previous build left running on a dev machine would
// only get in the way of Turbopack's own hot reload.
export function RegisterServiceWorker() {
  return (
    <SerwistProvider
      swUrl="/sw.js"
      disable={process.env.NODE_ENV !== "production"}
    />
  );
}
