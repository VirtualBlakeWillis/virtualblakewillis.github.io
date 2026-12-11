// Client-side checks that keep form-filling bots out of the contact form.
//
// Bot signals (honeypot, too-fast submit) are rejected silently: the form
// pretends to succeed so the bot learns nothing. Content problems a real person
// could make get a visible message so they can fix them.

/** No person reads the page and fills in four fields faster than this. */
export const MIN_FILL_TIME_MS = 3000;

/** Real messages have a few words; bot junk is usually one long token. */
export const MIN_MESSAGE_WORDS = 2;

/** Longest plausible word; random strings tend to run longer with no spaces. */
const MAX_WORD_LENGTH = 30;

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Value of the hidden honeypot field. People never see it, so never fill it. */
  honeypot: string;
  /** When the form was first shown, in ms since epoch. */
  startedAt: number;
  /** When it was submitted, in ms since epoch. */
  submittedAt: number;
}

export type SpamCheck =
  | { ok: true }
  | { ok: false; kind: "bot" }
  | { ok: false; kind: "invalid"; message: string };

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean);

export function checkSubmission(s: ContactSubmission): SpamCheck {
  if (s.honeypot.trim() !== "") return { ok: false, kind: "bot" };
  if (s.submittedAt - s.startedAt < MIN_FILL_TIME_MS) return { ok: false, kind: "bot" };

  const messageWords = words(s.message);
  if (messageWords.length < MIN_MESSAGE_WORDS) {
    return {
      ok: false,
      kind: "invalid",
      message: "Please write a little more in your message.",
    };
  }

  const fields = [s.name, s.subject, s.message];
  if (fields.some((f) => words(f).some((w) => w.length > MAX_WORD_LENGTH))) {
    return {
      ok: false,
      kind: "invalid",
      message: "Your message contains a very long word. Please check it and try again.",
    };
  }

  return { ok: true };
}
