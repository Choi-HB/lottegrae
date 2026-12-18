import { useEffect } from 'react';
import {
  DEFAULT_KEYWORDS,
  DEFAULT_OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  ROUTE_SEO,
  SITE_LOCALE,
  SITE_NAME,
  canonicalUrl,
} from '../lib/seoData';
import { buildRouteJsonLdDocument } from '../lib/structuredData';

interface SeoHeadProps {
  path: string;
}

function setMetaTag(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead({ path }: SeoHeadProps) {
  useEffect(() => {
    const meta = ROUTE_SEO[path] || ROUTE_SEO['/'];
    const canonical = canonicalUrl(meta.path);

    document.documentElement.lang = 'ko';
    document.title = meta.title;

    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', meta.keywords || DEFAULT_KEYWORDS);
    setMetaTag('meta[name="robots"]', 'name', 'robots', meta.noindex ? 'noindex, nofollow' : 'index, follow');
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.ogTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.ogDescription);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', SITE_LOCALE);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);
    setMetaTag('meta[property="og:image:width"]', 'property', 'og:image:width', String(OG_IMAGE_WIDTH));
    setMetaTag('meta[property="og:image:height"]', 'property', 'og:image:height', String(OG_IMAGE_HEIGHT));
    setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', OG_IMAGE_ALT);
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.ogTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.ogDescription);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);
    setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', OG_IMAGE_ALT);

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical);

    // 경로별 JSON-LD(WebPage·BreadcrumbList·FAQPage 등)를 클라이언트 내비게이션에서도 최신 상태로 유지
    let routeJsonLd = document.querySelector('script#route-jsonld') as HTMLScriptElement | null;
    if (!routeJsonLd) {
      routeJsonLd = document.createElement('script');
      routeJsonLd.type = 'application/ld+json';
      routeJsonLd.id = 'route-jsonld';
      document.head.appendChild(routeJsonLd);
    }
    routeJsonLd.textContent = JSON.stringify(buildRouteJsonLdDocument(meta.path));
  }, [path]);

  return null;
}
