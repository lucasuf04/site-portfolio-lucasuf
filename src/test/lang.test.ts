import { describe, expect, it } from "vitest";

import { UI } from "@/i18n/ui";
import * as en from "@/i18n/en-content";
import { pickLang } from "@/i18n/lang";
import {
  ADS_3D_EXAMPLES,
  ESCALA_EXAMPLES,
  PORTFOLIO_CONFIG,
  PROJECTS_BY_LANG,
  SAAS_EXAMPLES,
  SOCIAL_EXAMPLES,
  YOUTUBE_EXAMPLES,
} from "@/routes/index";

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
    const ids = [
      ...ADS_3D_EXAMPLES,
      ...SAAS_EXAMPLES,
      ...SOCIAL_EXAMPLES,
      ...YOUTUBE_EXAMPLES,
      ...ESCALA_EXAMPLES,
    ].map((v) => v.id);
    expect(Object.keys(en.VARIANTS_EN).sort()).toEqual(ids.sort());
  });

  it("has no dashes as punctuation and no email", () => {
    const text = JSON.stringify([en, UI.en]);
    expect(text).not.toMatch(/[—–]|@gmail/);
  });
});

describe("Own projects", () => {
  const own = [...ADS_3D_EXAMPLES, ...SAAS_EXAMPLES.slice(0, 2)];

  it.each(own.map((v) => [v.id, v] as const))("%s is labelled in both languages", (id, v) => {
    expect(v.description).toMatch(/^Projeto próprio/);
    expect(en.VARIANTS_EN[id]?.description).toMatch(/^Self-initiated/);
  });

  it("GMGN carries the financial notice", () => {
    const pt = ADS_3D_EXAMPLES.find((v) => v.id === "gmgn-3d")?.description;
    expect(pt).toContain("Simulação ilustrativa, não é recomendação de investimento");
    expect(en.VARIANTS_EN["gmgn-3d"]?.description).toContain(
      "Illustrative simulation, not financial advice",
    );
  });
});

describe("3D commercials", () => {
  const videos = (lang: "pt" | "en") =>
    PROJECTS_BY_LANG[lang]
      .find((p) => p.id === "comerciais-3d")
      ?.carouselItems?.map((v) => v.horizontalVideo ?? v.verticalVideo);

  it("uses the video of each language", () => {
    const names = ["superlight", "openbot", "nomad", "gmgn"];
    expect(videos("pt")).toEqual(names.map((n) => `/videos/3d-${n}.mp4?v=2`));
    expect(videos("en")).toEqual(names.map((n) => `/videos/3d-${n}-en.mp4?v=2`));
  });
});

describe("Services", () => {
  it("has 6 services, 6 projects and no email", () => {
    expect(en.SERVICES_EN).toHaveLength(6);
    expect(Object.values(en.PROJECTS_EN).map((p) => p.name)).toEqual(
      en.SERVICES_EN.map((s) => s.title),
    );
    expect(JSON.stringify([UI, PORTFOLIO_CONFIG])).not.toContain("@gmail");
  });
});
