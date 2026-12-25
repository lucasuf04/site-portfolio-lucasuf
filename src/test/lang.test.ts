import { describe, expect, it } from "vitest";

import { UI } from "@/i18n/ui";
import * as en from "@/i18n/en-content";
import { pickLang } from "@/i18n/lang";
import { ESCALA_EXAMPLES, SAAS_EXAMPLES, SOCIAL_EXAMPLES, YOUTUBE_EXAMPLES } from "@/routes/index";

describe("pickLang", () => {
  it.each([
    ["", undefined, "pt-BR,pt;q=0.9,en;q=0.8", "pt"],
    ["", undefined, "pt-PT", "pt"],
    ["", undefined, "en-US,en;q=0.9,pt;q=0.5", "en"],
    ["", undefined, "de-DE,de;q=0.9", "en"],
    ["", undefined, undefined, "en"],
    ["", "a=1; lang=en", "pt-BR", "en"],
    ["?lang=pt", "lang=en", "en-US", "pt"],
    ["?lang=xx&utm_source=linkedin", undefined, "en-US", "en"],
  ])("search=%s cookie=%s accept=%s => %s", (search, cookie, accept, expected) => {
    expect(pickLang(search, cookie, accept)).toBe(expected);
  });
});

describe("English copy", () => {
  it("covers every video", () => {
    const ids = [...SAAS_EXAMPLES, ...SOCIAL_EXAMPLES, ...YOUTUBE_EXAMPLES, ...ESCALA_EXAMPLES].map(
      (v) => v.id,
    );
    expect(Object.keys(en.VARIANTS_EN).sort()).toEqual(ids.sort());
  });

  it("has no dashes as punctuation and no email", () => {
    const text = JSON.stringify([en, UI.en]);
    expect(text).not.toMatch(/[—–]|@gmail/);
  });
});
