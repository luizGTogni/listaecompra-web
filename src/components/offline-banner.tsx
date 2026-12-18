"use client";

import { WifiSlash } from "@phosphor-icons/react";
import { useOnlineStatus } from "@/hooks/use-online-status";

// A thin bar at the very top of the page while the device has no network
// connection. Not fixed/sticky, on purpose: it is one more block in normal
// flow, so it never overlaps the header or a sheet, and just scrolls away
// with the rest of the page (it reappears once back online, since the
// component unmounts nothing else to keep track of).
export function OfflineBanner() {
  const online = useOnlineStatus();

  if (online) return null;

  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 bg-secondary px-4 py-2 text-center text-sm font-medium text-secondary-foreground"
    >
      <WifiSlash aria-hidden />
      Você está offline. Algumas ações podem não funcionar.
    </div>
  );
}
