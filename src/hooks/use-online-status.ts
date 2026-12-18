import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getSnapshot() {
  return navigator.onLine;
}

// `navigator` does not exist during SSR, so the server (and the very first
// client render, before hydration) always says "online" — the real value
// follows right after. `useSyncExternalStore` is the correct API for reading
// a value React does not own (the browser's connectivity state): it keeps
// server and client renders consistent without a manual `useState` +
// `useEffect` pair, and without ever calling `setState` from inside an
// effect. It only reflects whether the device has a network connection, not
// whether the backend is reachable.
export function useOnlineStatus() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
