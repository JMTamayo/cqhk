import { beforeEach, describe, expect, it, vi } from "vitest";

/** A fresh copy, as after a reload: only the browser's storage survives. */
async function reload() {
  vi.resetModules();
  return import("./useRemembered");
}

function fakeStorage() {
  const items = new Map<string, string>();
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
  };
}

describe("what is remembered", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", fakeStorage());
    vi.stubGlobal("sessionStorage", fakeStorage());
  });

  it("survives a reload", async () => {
    (await reload()).writeRaw("text", "visit", '"HK4ABC"');
    expect((await reload()).readRaw("text", "visit")).toBe('"HK4ABC"');
  });

  it("only lasts beyond the visit when asked to", async () => {
    const { writeRaw } = await reload();
    writeRaw("text", "visit", '"CQ"');
    writeRaw("zone", "always", '"utc"');
    vi.stubGlobal("sessionStorage", fakeStorage());
    const { readRaw } = await reload();
    expect(readRaw("text", "visit")).toBeNull();
    expect(readRaw("zone", "always")).toBe('"utc"');
  });

  it("still works on the page when storage is blocked", async () => {
    const blocked = () => {
      throw new Error("blocked");
    };
    vi.stubGlobal("sessionStorage", { getItem: blocked, setItem: blocked });
    const { readRaw, writeRaw } = await reload();
    expect(readRaw("text", "visit")).toBeNull();
    writeRaw("text", "visit", '"CQ"');
    expect(readRaw("text", "visit")).toBe('"CQ"');
  });
});

describe("decode", () => {
  it("gives back what was stored, an empty text included", async () => {
    const { decode } = await reload();
    expect(decode('"CQ"', "HK4ABC")).toBe("CQ");
    expect(decode('""', "HK4ABC")).toBe("");
    expect(decode('{"slot":2}', { slot: 1 })).toEqual({ slot: 2 });
  });

  it.each([null, "not json", "null", "5", '{"slot":"2"}', "{}"])(
    "falls back to the initial value for %s",
    async (raw) => {
      const { decode } = await reload();
      const initial = { slot: 1 };
      expect(decode(raw, initial)).toBe(initial);
    },
  );

  it("rejects values the site no longer understands", async () => {
    const { between, decode } = await reload();
    expect(decode("80", 15, between(0, 100))).toBe(80);
    expect(decode("800", 15, between(0, 100))).toBe(15);
  });
});
