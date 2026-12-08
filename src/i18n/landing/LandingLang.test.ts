import { describe, it, expect, beforeEach, vi } from "vitest";
import { detectInitial } from "./LandingLang";

describe("default site language", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it("is Arabic for a new visitor, whatever the browser language", () => {
    vi.spyOn(window.navigator, "language", "get").mockReturnValue("en-US");
    expect(detectInitial()).toBe("ar");
  });

  it("is overridden by a returning visitor's saved choice", () => {
    window.localStorage.setItem("falah.lang", "ur");
    expect(detectInitial()).toBe("ur");
  });

  it("falls back to Arabic when the saved value is not a supported language", () => {
    window.localStorage.setItem("falah.lang", "fr");
    expect(detectInitial()).toBe("ar");
  });
});
