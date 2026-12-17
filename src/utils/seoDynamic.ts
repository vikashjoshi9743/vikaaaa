import { SERVICE_DETAILS_MAP } from '../data/serviceDetailsData';
import { BLOG_POSTS_MAP } from '../data/blogData';
import { BASE_URL, DEFAULT_OG_IMAGE, SEOMeta } from './seo';

/**
 * Returns structured metadata for individual service detail pages
 */
export function getServiceDetailSEO(slug: string): SEOMeta {
  let canonicalSlug = slug;
  if (slug === 'promotion') canonicalSlug = 'career-growth';
  if (slug === 'kundli-matching') canonicalSlug = 'marriage-match';

  const service = SERVICE_DETAILS_MAP[slug] || SERVICE_DETAILS_MAP[canonicalSlug];
  if (!service) {
    return {
      title: 'Vedic Astrology Consultation | Pandit Sarwan Ji',
      description:
        'Authentic Vedic astrology, Kundli analysis, and personalized consultation by Pandit Sarwan Ji (Haridwar). Call/WhatsApp: +91 7986877465.',
      canonicalUrl: `${BASE_URL}/services/${slug}`,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website',
      noindex: false,
    };
  }

  const truncateAtWord = (text: string, maxLen: number): string => {
    if (text.length <= maxLen) return text;
    const cut = text.slice(0, maxLen).replace(/\s+\S*$/, '').replace(/[&,\-–|:]+$/, '').trim();
    return cut || text.slice(0, maxLen).trim();
  };

  // Clean, concise, high-CTR title (<= 68 chars, no nested brackets or mid-word cuts)
  const cleanName = (service.titleEn || service.title).replace(/\s*\([^)]*\)/g, '').trim();
  const baseTitle = `${cleanName} | Pandit Sarwan Ji`;
  const title =
    baseTitle.length <= 68
      ? baseTitle
      : `${truncateAtWord(cleanName, 48)} | Love Astro Guide`;
  const rawDesc = `${service.heroDescription} Call/WhatsApp: +91 7986877465.`;
  const description = rawDesc.length <= 160 ? rawDesc : `${truncateAtWord(service.heroDescription, 130)}... +91 7986877465`;
  const canonicalUrl = `${BASE_URL}/services/${canonicalSlug}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.titleEn} - ${service.title}`,
    serviceType: 'Vedic Astrology Consultation',
    category: service.category,
    provider: {
      '@id': `${BASE_URL}/#organization`,
    },
    description: service.heroDescription,
    url: canonicalUrl,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
      { '@type': 'ListItem', position: 3, name: service.titleEn || service.title, item: canonicalUrl },
    ],
  };

  return {
    title,
    description,
    canonicalUrl,
    keywords: `${service.titleEn}, ${service.title}, ${service.category}, Best Astrologer in India, Pandit Sarwan Ji Haridwar, Vedic Astrology Remedy, ज्योतिष परामर्श, समाधान`,
    ogImage: service.imageUrl || DEFAULT_OG_IMAGE,
    ogType: 'article',
    noindex: false,
    structuredData: [structuredData, breadcrumbSchema],
  };
}

/**
 * Returns structured metadata for individual blog article pages
 */
export function getBlogDetailSEO(slug: string): SEOMeta {
  const post = BLOG_POSTS_MAP[slug];
  if (!post) {
    return {
      title: 'Astrology Article | Love Astro Guide',
      description: 'Vedic astrology insights and guidance by Pandit Sarwan Ji on Love Astro Guide.',
      canonicalUrl: `${BASE_URL}/blog/${slug}`,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'article',
      noindex: false,
    };
  }

  const truncateAtWord = (text: string, maxLen: number): string => {
    if (text.length <= maxLen) return text;
    const cut = text.slice(0, maxLen).replace(/\s+\S*$/, '').replace(/[&,\-–|:]+$/, '').trim();
    return cut || text.slice(0, maxLen).trim();
  };

  const SHORT_BLOG_TITLES: Record<string, string> = {
    'love-problems-astrological-remedies': 'Love Relationship Astrology Remedies | Love Astro Guide',
    'kundli-matching-36-gunas-manglik-truth': '36 Guna Milan & Manglik Dosha Truth | Love Astro Guide',
    'career-growth-tenth-house-astrology': '10th House in Career & Job Growth | Love Astro Guide',
    'business-growth-partnership-astrology-guide': 'Business Profit & Partnership Guide | Love Astro Guide',
    'understanding-12-houses-janam-kundli': '12 Houses of Janam Kundli Guide | Love Astro Guide',
    'numerology-mulank-bhagyank-name-vibration': 'Mulank, Bhagyank & Name Numerology | Love Astro Guide',
    'home-vastu-positive-energy-remedies': 'Vastu Tips for Home & Shop Energy | Love Astro Guide',
    'gemstones-astrological-rules-wearing': 'Gemstone Wearing Rules & Muhurat | Love Astro Guide',
  };

  const cleanBlogName = (post.titleEn || post.title).trim();
  const blogTitleCandidate = `${cleanBlogName} | Love Astro Guide`;
  const title =
    SHORT_BLOG_TITLES[slug] ||
    (blogTitleCandidate.length <= 60
      ? blogTitleCandidate
      : `${truncateAtWord(cleanBlogName, 40)} | Love Astro Guide`);
  const rawBlogDesc = `${post.excerpt} By Pandit Sarwan Ji (Haridwar).`;
  const description =
    rawBlogDesc.length <= 160 ? rawBlogDesc : `${truncateAtWord(post.excerpt, 152)}...`;
  const canonicalUrl = `${BASE_URL}/blog/${slug}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: '2026-08-01',
    dateModified: '2026-12-16',
    author: {
      '@id': `${BASE_URL}/#person`,
    },
    publisher: {
      '@id': `${BASE_URL}/#organization`,
    },
    image: post.imageUrl || DEFAULT_OG_IMAGE,
    mainEntityOfPage: canonicalUrl,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.titleEn || post.title, item: canonicalUrl },
    ],
  };

  return {
    title,
    description,
    canonicalUrl,
    keywords: `${post.titleEn}, ${post.categoryLabel}, Pandit Sarwan Ji Haridwar, Vedic Astrology Blog, Kundli Remedies, ज्योतिष लेख, उपाय`,
    ogImage: post.imageUrl || DEFAULT_OG_IMAGE,
    ogType: 'article',
    noindex: false,
    structuredData: [structuredData, breadcrumbSchema],
  };
}
