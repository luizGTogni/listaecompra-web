import { defaultCache } from "@serwist/next/worker";
import { Serwist, type PrecacheEntry, type SerwistGlobalConfig } from "serwist";

// Not a route: Next only treats specific filenames (page, layout, route...)
// as App Router conventions, so this one is invisible to routing and is
// instead picked up by `withSerwistInit` (`next.config.ts`) as the service
// worker's own source, compiled separately into `public/sw.js`.
declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}
declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  // The build's own list of static files (JS/CSS/fonts/icons) to precache,
  // filled in at build time by `withSerwistInit`. This, not the API, is the
  // "app shell": what lets the app open with no network at all, before any
  // data request even runs.
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  // `defaultCache` only ever matches this app's own origin (Next's static
  // assets, fonts, images, pages) or its own `/api/*` routes — this app has
  // none, the backend lives on a different origin entirely (`NEXT_PUBLIC_API_URL`),
  // so nothing from `apiFetch` is ever matched here. That is deliberate: a
  // response tied to the session cookie has no business sitting in a cache
  // that outlives `useSignOut`'s `queryClient.clear()`.
  runtimeCaching: defaultCache,
});

serwist.addEventListeners();
