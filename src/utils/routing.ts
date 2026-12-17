export type AppRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'service-detail'
  | 'kundli'
  | 'rashifal'
  | 'blog'
  | 'blog-detail'
  | 'testimonials'
  | 'consultation'
  | 'contact'
  | 'consultation-success'
  | 'privacy'
  | 'terms'
  | 'not-found';

export interface ParsedLocation {
  route: AppRoute;
  serviceSlug?: string;
  blogSlug?: string;
}

export function normalizeServiceSlug(slug: string): string {
  const clean = slug.toLowerCase().replace(/\/+$/, '');
  if (clean === 'promotion') return 'career-growth';
  if (clean === 'kundli-matching') return 'marriage-match';
  return clean;
}

export function parseLocation(pathname: string): ParsedLocation {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (normalized === '/') return { route: 'home' };
  if (normalized === '/about') return { route: 'about' };
  if (normalized === '/services') return { route: 'services' };
  if (normalized.startsWith('/services/')) {
    const rawSlug = normalized.replace(/^\/services\//, '').replace(/\/+$/, '');
    const slug = normalizeServiceSlug(rawSlug);
    if (slug) {
      return { route: 'service-detail', serviceSlug: slug };
    }
    return { route: 'services' };
  }
  if (normalized === '/kundli') return { route: 'kundli' };
  if (normalized === '/rashifal') return { route: 'rashifal' };
  if (normalized === '/blog') return { route: 'blog' };
  if (normalized.startsWith('/blog/')) {
    const slug = normalized.replace(/^\/blog\//, '').replace(/\/+$/, '');
    if (slug) {
      return { route: 'blog-detail', blogSlug: slug };
    }
    return { route: 'blog' };
  }
  if (normalized === '/testimonials') return { route: 'testimonials' };
  if (normalized === '/consultation') return { route: 'consultation' };
  if (normalized === '/contact') return { route: 'contact' };
  if (normalized === '/privacy') return { route: 'privacy' };
  if (normalized === '/terms') return { route: 'terms' };
  if (normalized === '/consultation-success') return { route: 'consultation-success' };
  return { route: 'not-found' };
}

export function getRouteIdentity(pathname: string): string {
  const parsed = parseLocation(pathname);
  if (parsed.route === 'service-detail') {
    return `service-detail:${parsed.serviceSlug || 'love-relationship'}`;
  }
  if (parsed.route === 'blog-detail') {
    return `blog-detail:${parsed.blogSlug || 'love-problems-astrological-remedies'}`;
  }
  return parsed.route;
}

export function routeToPath(route: AppRoute, serviceSlug?: string, blogSlug?: string): string {
  switch (route) {
    case 'about':
      return '/about';
    case 'services':
      return '/services';
    case 'service-detail':
      return `/services/${serviceSlug || 'love-relationship'}`;
    case 'kundli':
      return '/kundli';
    case 'rashifal':
      return '/rashifal';
    case 'blog':
      return '/blog';
    case 'blog-detail':
      return `/blog/${blogSlug || 'love-problems-astrological-remedies'}`;
    case 'testimonials':
      return '/testimonials';
    case 'consultation':
      return '/consultation';
    case 'contact':
      return '/contact';
    case 'privacy':
      return '/privacy';
    case 'terms':
      return '/terms';
    case 'consultation-success':
      return '/consultation-success';
    case 'not-found':
      return '/404';
    case 'home':
    default:
      return '/';
  }
}
