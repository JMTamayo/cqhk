import { describe, expect, it } from "vitest";
import { speakerState } from "./tone";

describe("speakerState", () => {
  it("opens only for the tone it expects", () => {
    expect(speakerState({ kind: "ctcss", sent: 100, expected: 100 })).toBe(
      "open",
    );
    expect(speakerState({ kind: "ctcss", sent: 67, expected: 100 })).toBe(
      "closed",
    );
  });

  it("waits for the whole DCS code before deciding", () => {
    const code = { kind: "dcs", sent: "023", expected: "023" } as const;
    expect(speakerState({ ...code, read: 22 })).toBe("reading");
    expect(speakerState({ ...code, read: 23 })).toBe("open");
    expect(speakerState({ ...code, expected: "754", read: 23 })).toBe("closed");
  });
});
