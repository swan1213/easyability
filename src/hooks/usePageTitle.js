import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, PAGE_META, SITE_NAME } from "../pageMeta.js";
import { SITE_URL } from "../site.js";

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

// Sets the tab title, meta description, canonical link and social-share tags for the current page.
// Titles and descriptions live in src/pageMeta.js. `fallbackTitle` is used for pages not listed there.
export function usePageTitle(fallbackTitle) {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = PAGE_META[pathname];
    const known = Boolean(meta);
    const base = meta?.title || fallbackTitle;
    const title = !base ? DEFAULT_TITLE : base === DEFAULT_TITLE ? base : `${base} — ${SITE_NAME}`;
    const description = meta?.description || DEFAULT_DESCRIPTION;
    const url = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setCanonical(url);
    // Unknown addresses (the "Page not found" page) should not appear in search results.
    setMeta("name", "robots", known ? "index, follow" : "noindex, follow");
  }, [pathname, fallbackTitle]);
}
