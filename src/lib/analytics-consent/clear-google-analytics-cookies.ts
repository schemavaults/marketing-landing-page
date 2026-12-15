/**
 * Names of the cookies Google Analytics 4 sets: `_ga` and `_ga_<container>`
 * (and the legacy `_gid` / `_gat*` of older tags).
 */
export function isGoogleAnalyticsCookieName(name: string): boolean {
  return name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name.startsWith("_gat");
}

/**
 * The domains a cookie may have been set on for this host: the host itself
 * and each parent domain (GA sets its cookies on the top-most domain it can,
 * e.g. `.schemavaults.com`).
 */
export function cookieDomainCandidates(hostname: string): string[] {
  const parts: string[] = hostname.split(".").filter((p) => p.length > 0);
  const candidates: string[] = [];
  for (let i = 0; i < parts.length - 1; i++) {
    candidates.push(parts.slice(i).join("."));
  }
  if (candidates.length === 0 && hostname.length > 0) candidates.push(hostname);
  return candidates;
}

/** Deletes the Google Analytics cookies this page can see, on every domain they may have been set on. */
export function clearGoogleAnalyticsCookies(): void {
  if (typeof document === "undefined") return;
  const names: string[] = document.cookie
    .split(";")
    .map((pair) => pair.split("=")[0]?.trim() ?? "")
    .filter((name) => name.length > 0 && isGoogleAnalyticsCookieName(name));
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; path=/";
  for (const name of names) {
    document.cookie = `${name}=; ${expired}`;
    for (const domain of cookieDomainCandidates(window.location.hostname)) {
      document.cookie = `${name}=; ${expired}; domain=${domain}`;
      document.cookie = `${name}=; ${expired}; domain=.${domain}`;
    }
  }
}
