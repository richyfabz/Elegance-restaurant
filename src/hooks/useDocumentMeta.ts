import { useEffect } from 'react';
import { restaurantConfig } from '@/config/restaurant';

type SeoOptions = {
  canonicalPath?: string;
  imagePath?: string;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
  siteName?: string;
};

const fallbackOrigin = 'http://localhost:4173';
const weekdayLabels = {
  sun: 'Sunday',
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
} as const;

function getOrigin() {
  if (typeof window === 'undefined') {
    return fallbackOrigin;
  }
  return window.location.origin || fallbackOrigin;
}

function toAbsoluteUrl(pathname: string) {
  return new URL(pathname, getOrigin()).toString();
}

function updateMeta(selector: string, createAttrs: Record<string, string>, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    Object.entries(createAttrs).forEach(([key, value]) => tag?.setAttribute(key, value));
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function branchStructuredData() {
  return restaurantConfig.locations.map((branch) => ({
    '@type': 'Restaurant',
    name: branch.name,
    url: toAbsoluteUrl('/'),
    description: `${restaurantConfig.name} ${branch.city} branch.`,
    telephone: branch.phone,
    email: restaurantConfig.email,
    priceRange: '₦₦',
    servesCuisine: ['Nigerian'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.address,
      addressLocality: branch.city,
      addressCountry: 'NG',
    },
    hasMap: branch.directionsUrl,
    openingHoursSpecification: Object.entries(branch.openingHours).flatMap(([day, hours]) =>
      hours
        ? [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: `https://schema.org/${weekdayLabels[day as keyof typeof weekdayLabels]}`,
              opens: hours.open,
              closes: hours.close,
            },
          ]
        : [],
    ),
  }));
}

export function useDocumentMeta(title: string, description: string, options: SeoOptions = {}) {
  useEffect(() => {
    document.title = title;

    updateMeta('meta[name="description"]', { name: 'description' }, description);
    updateMeta('meta[property="og:title"]', { property: 'og:title' }, title);
    updateMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    updateMeta('meta[property="og:type"]', { property: 'og:type' }, 'website');
    updateMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, options.siteName ?? restaurantConfig.name);
    updateMeta('meta[property="og:url"]', { property: 'og:url' }, toAbsoluteUrl(options.canonicalPath ?? window.location.pathname));
    updateMeta(
      'meta[property="og:image"]',
      { property: 'og:image' },
      toAbsoluteUrl(options.imagePath ?? restaurantConfig.heroImage),
    );
    updateMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    updateMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
    updateMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
    updateMeta(
      'meta[name="twitter:image"]',
      { name: 'twitter:image' },
      toAbsoluteUrl(options.imagePath ?? restaurantConfig.heroImage),
    );

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = toAbsoluteUrl(options.canonicalPath ?? window.location.pathname);

    let structuredDataTag = document.head.querySelector<HTMLScriptElement>('script[data-elegance-structured-data="true"]');
    if (!structuredDataTag) {
      structuredDataTag = document.createElement('script');
      structuredDataTag.type = 'application/ld+json';
      structuredDataTag.setAttribute('data-elegance-structured-data', 'true');
      document.head.appendChild(structuredDataTag);
    }

    const structuredData = options.structuredData ?? branchStructuredData();
    structuredDataTag.textContent = JSON.stringify(Array.isArray(structuredData) ? structuredData : [structuredData]);
  }, [description, options.canonicalPath, options.imagePath, options.siteName, options.structuredData, title]);
}
