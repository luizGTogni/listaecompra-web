import { act, render, screen } from "@testing-library/react";
import { OfflineBanner } from "./offline-banner";

afterEach(() => {
  vi.unstubAllGlobals();
});

function setNavigatorOnLine(value: boolean) {
  vi.stubGlobal("navigator", { ...navigator, onLine: value });
}

describe("OfflineBanner", () => {
  it("shows nothing while online", () => {
    setNavigatorOnLine(true);
    render(<OfflineBanner />);

    expect(screen.queryByRole("status")).toBeNull();
  });

  it("appears while offline and clears once back online", () => {
    setNavigatorOnLine(false);
    render(<OfflineBanner />);

    expect(screen.getByRole("status")).toHaveTextContent("Você está offline");

    setNavigatorOnLine(true);
    act(() => window.dispatchEvent(new Event("online")));

    expect(screen.queryByRole("status")).toBeNull();
  });
});
