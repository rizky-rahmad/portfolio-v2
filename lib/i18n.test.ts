import test from "node:test";
import assert from "node:assert/strict";
import { COPY, DEFAULT_LOCALE, isLocale } from "./i18n.ts";

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") {
    out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
  } else if (value && typeof value === "object") {
    for (const v of Object.values(value)) collectStrings(v, out);
  }
  return out;
}

test("isLocale accepts only en and id", () => {
  assert.equal(DEFAULT_LOCALE, "en");
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("id"), true);
  assert.equal(isLocale("fr"), false);
  assert.equal(isLocale(null), false);
});

test("EN and ID dictionaries have matching item counts and IDs", () => {
  assert.deepEqual(
    COPY.en.education.items.map((i) => i.id),
    COPY.id.education.items.map((i) => i.id)
  );
  assert.deepEqual(
    COPY.en.experience.items.map((i) => i.id),
    COPY.id.experience.items.map((i) => i.id)
  );
  assert.deepEqual(
    COPY.en.experience.items.map((i) =>
      (i.projects ?? []).map((p) => [p.name, p.demoUrl ?? null, p.points.length])
    ),
    COPY.id.experience.items.map((i) =>
      (i.projects ?? []).map((p) => [p.name, p.demoUrl ?? null, p.points.length])
    )
  );
  assert.deepEqual(
    COPY.en.certifications.others.map((i) => i.id),
    COPY.id.certifications.others.map((i) => i.id)
  );
  assert.deepEqual(
    COPY.en.projects.items.map((i) => [i.id, Boolean(i.caseStudy)]),
    COPY.id.projects.items.map((i) => [i.id, Boolean(i.caseStudy)])
  );
  assert.equal(
    COPY.en.chatbot.starterPrompts.length,
    COPY.id.chatbot.starterPrompts.length
  );
});

test("Copy avoids banned AI-tell phrases and em dashes", () => {
  const bannedPatterns = [
    /\bdelve\b/i,
    /\bseamless(ly)?\b/i,
    /\brobust\b/i,
    /\bgame-changer\b/i,
    /\bunlock the power\b/i,
    /\bin today's fast-paced\b/i,
    /\bbukan sekadar\b/i,
    /\bdi era digital\b/i,
    /\bsecara mulus\b/i,
    /\btanpa hambatan\b/i,
    /—/,
  ];

  for (const locale of ["en", "id"] as const) {
    const strings = collectStrings(COPY[locale]);
    assert.ok(strings.length > 50, `${locale} copy should be populated`);
    for (const text of strings) {
      for (const pattern of bannedPatterns) {
        assert.equal(
          pattern.test(text),
          false,
          `Found banned pattern ${pattern} in ${locale}: "${text}"`
        );
      }
    }
  }
});
