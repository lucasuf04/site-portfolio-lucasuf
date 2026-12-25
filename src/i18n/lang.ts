import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";

export type Lang = "en" | "pt";

const COOKIE = "lang";
const ONE_YEAR = 60 * 60 * 24 * 365;

function parseLang(value: string | null | undefined): Lang | undefined {
  return value === "en" || value === "pt" ? value : undefined;
}

function langFromCookie(cookie: string | undefined): Lang | undefined {
  return parseLang(cookie?.match(/(?:^|;\s*)lang=(\w+)/)?.[1]);
}

/** Português só quando é o idioma preferido do navegador. Todo o resto (inclusive robôs) vê inglês. */
export function langFromAcceptLanguage(header: string | undefined): Lang {
  let best = { tag: "", q: 0 };
  for (const part of (header ?? "").split(",")) {
    const [tag = "", ...params] = part.trim().toLowerCase().split(";");
    const qParam = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    const q = qParam ? Number(qParam.slice(2)) : 1;
    if (tag && q > best.q) best = { tag, q };
  }
  return /^pt(-|$)/.test(best.tag) ? "pt" : "en";
}

/** Ordem: ?lang= no link, escolha salva no seletor, idioma do navegador. */
export function pickLang(
  search: string,
  cookie: string | undefined,
  acceptLanguage: string | undefined,
): Lang {
  return (
    parseLang(new URLSearchParams(search).get("lang")) ??
    langFromCookie(cookie) ??
    langFromAcceptLanguage(acceptLanguage)
  );
}

export const resolveLang = createIsomorphicFn()
  .server((search: string): Lang => {
    setResponseHeader("Vary", "Accept-Language, Cookie");
    return pickLang(search, getRequestHeader("cookie"), getRequestHeader("accept-language"));
  })
  .client(
    (search: string): Lang => pickLang(search, document.cookie, navigator.languages.join(",")),
  );

export function saveLang(lang: Lang) {
  document.cookie = `${COOKIE}=${lang}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}
