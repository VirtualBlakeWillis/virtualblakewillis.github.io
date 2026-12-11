import { describe, expect, it } from "vitest";
import { checkSubmission, MIN_FILL_TIME_MS, type ContactSubmission } from "./spamGuard";

const human = (overrides: Partial<ContactSubmission> = {}): ContactSubmission => ({
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Project idea",
  message: "Hi Blake, I'd love to chat about a project.",
  honeypot: "",
  startedAt: 0,
  submittedAt: 20_000,
  ...overrides,
});

describe("checkSubmission", () => {
  it("accepts a normal message", () => {
    expect(checkSubmission(human())).toEqual({ ok: true });
  });

  it("silently rejects when the honeypot is filled", () => {
    expect(checkSubmission(human({ honeypot: "http://spam.example" }))).toEqual({
      ok: false,
      kind: "bot",
    });
  });

  it("silently rejects a submit faster than a person could type", () => {
    expect(checkSubmission(human({ submittedAt: MIN_FILL_TIME_MS - 1 }))).toEqual({
      ok: false,
      kind: "bot",
    });
  });

  it("accepts a submit right at the minimum fill time", () => {
    expect(checkSubmission(human({ submittedAt: MIN_FILL_TIME_MS }))).toEqual({ ok: true });
  });

  it("rejects a one-word jumble with a message the visitor can act on", () => {
    const result = checkSubmission(human({ message: "xKqJvbLmTzRw" }));
    expect(result).toMatchObject({ ok: false, kind: "invalid" });
  });

  it("rejects random strings with no spaces in any field", () => {
    const junk = "aSdKjHqWeRtYuIoPzXcVbNmLkJhGfDsA";
    expect(checkSubmission(human({ name: junk }))).toMatchObject({ kind: "invalid" });
    expect(checkSubmission(human({ subject: junk }))).toMatchObject({ kind: "invalid" });
  });

  it("ignores surrounding whitespace when counting words", () => {
    expect(checkSubmission(human({ message: "   hello   " }))).toMatchObject({ kind: "invalid" });
    expect(checkSubmission(human({ message: "  hello there  " }))).toEqual({ ok: true });
  });
});
