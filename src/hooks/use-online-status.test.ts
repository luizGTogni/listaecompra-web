import { act, renderHook } from "@testing-library/react";
import { useOnlineStatus } from "./use-online-status";

afterEach(() => {
  vi.unstubAllGlobals();
});

function setNavigatorOnLine(value: boolean) {
  vi.stubGlobal("navigator", { ...navigator, onLine: value });
}

describe("useOnlineStatus", () => {
  it("starts from navigator.onLine", () => {
    setNavigatorOnLine(false);

    const { result } = renderHook(() => useOnlineStatus());

    expect(result.current).toBe(false);
  });

  it("follows the online/offline events", () => {
    setNavigatorOnLine(true);
    const { result } = renderHook(() => useOnlineStatus());

    setNavigatorOnLine(false);
    act(() => window.dispatchEvent(new Event("offline")));
    expect(result.current).toBe(false);

    setNavigatorOnLine(true);
    act(() => window.dispatchEvent(new Event("online")));
    expect(result.current).toBe(true);
  });
});
