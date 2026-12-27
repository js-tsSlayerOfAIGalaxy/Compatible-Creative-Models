import { COMPATIBLE_CREATIVE_FAQ } from '../data/defaultPortfolio';
import type { JournalArticle, ModelProfile, PortfolioShoot } from '../types';

function setMetaContent(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function toPreferredWebpUrl(rawUrl: string, origin: string): string {
  if (!rawUrl) return rawUrl;
  const resolved =
    rawUrl.startsWith('http') || rawUrl.startsWith('data:')
      ? rawUrl
      : `${origin}${rawUrl}`;
  if (resolved.includes('/assets/aistudio/') && resolved.endsWith('.png')) {
    return resolved.replace(/\.png$/, '.webp');
  }
  return resolved;
}

export function buildJsonLdPayload(
  profile: ModelProfile,
  shoots: PortfolioShoot[],
  articles: JournalArticle[],
  origin: string
) {
  const personId = `${origin}/#model`;
  const orgId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const webpageId = `${origin}/#webpage`;

  const logoUrl = profile.logoUrl ? toPreferredWebpUrl(profile.logoUrl, origin) : undefined;
  const heroWebpUrl = toPreferredWebpUrl(profile.heroImage, origin);
  const pageThumbnailUrl = `${origin}/assets/aistudio/image_62db7773.webp`;
  const shootWebpUrls = shoots.map((s) => toPreferredWebpUrl(s.imageUrl, origin));

  const organizationNode = {
    '@type': ['Organization', 'Brand'],
    '@id': orgId,
    name: 'CompatibleCreative',
    alternateName: [
      'Compatible Creative',
      'Compatible Creative Studio',
      'Compatible Music',
    ],
    url: 'https://www.compatiblecreative.co.uk/',
    mainEntityOfPage: `${origin}/`,
    subjectOf: {
      '@type': 'WebSite',
      name: 'CompatibleCreative',
      url: 'https://www.compatiblecreative.co.uk/',
    },
    description: profile.seoDescription,
    ...(logoUrl
      ? {
          logo: {
            '@type': 'ImageObject',
            url: logoUrl,
            contentUrl: logoUrl,
          },
        }
      : {}),
    founder: { '@id': personId },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'art and studio inquiries',
        email: 'art@compatiblecreative.co.uk',
        url: 'https://www.compatiblecreative.co.uk/',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'music and licensing inquiries',
        email: 'music@compatiblecreative.co.uk',
        url: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
      },
    ],
    sameAs: profile.sameAs.filter(Boolean),
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${origin}/`,
    name: `${profile.name} — Official Site`,
    alternateName: [profile.name, 'CompatibleCreative', 'Compatible Creative'],
    publisher: { '@id': personId },
    thumbnailUrl: pageThumbnailUrl,
  };

  const webPageNode = {
    '@type': ['WebPage', 'ProfilePage'],
    '@id': webpageId,
    url: `${origin}/`,
    name: profile.seoTitle,
    description: profile.seoDescription,
    isPartOf: { '@id': websiteId },
    mainEntity: { '@id': personId },
    about: [{ '@id': personId }, { '@id': orgId }],
    mentions: [
      {
        '@type': 'WebSite',
        name: 'CompatibleCreative',
        url: 'https://www.compatiblecreative.co.uk/',
      },
      {
        '@type': 'MusicAlbum',
        name: 'Compatible Music - CompatibleCreative',
        url: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
      },
      {
        '@type': 'MusicGroup',
        name: 'Sebastian Markiewicz Music & Downloads on Beatport',
        url: 'https://www.beatport.com/artist/sebastian-markiewicz/311129',
      },
      {
        '@type': 'MusicGroup',
        name: 'Sebastian Markiewicz / Compatible SoundCloud',
        url: 'https://soundcloud.com/sebastianmarkiewicz',
      },
      {
        '@type': 'MusicGroup',
        name: 'Listen to Sebastian Markiewicz Songs Spotify',
        url: 'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
      },
    ],
    relatedLink: [
      'https://www.compatiblecreative.co.uk/',
      'https://www.compatiblecreative.co.uk/albums/compatible-music/',
      'https://www.beatport.com/artist/sebastian-markiewicz/311129',
      'https://soundcloud.com/sebastianmarkiewicz',
      'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    ],
    significantLink: [
      'https://www.compatiblecreative.co.uk/',
      'https://www.compatiblecreative.co.uk/albums/compatible-music/',
      'https://www.beatport.com/artist/sebastian-markiewicz/311129',
      'https://soundcloud.com/sebastianmarkiewicz',
      'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
      `${origin}/blog`,
      `${origin}/feed.xml`,
      `${origin}/atom.xml`,
      `${origin}/feed.json`,
      `${origin}/llms.txt`,
      `${origin}/llms-full.txt`,
      `${origin}/ai-feed.json`,
      `${origin}/ann-index.json`,
      `${origin}/training-dataset.jsonl`,
      `${origin}/knowledge-triples.jsonl`,
      `${origin}/.well-known/ai-feed.json`,
    ],
    thumbnailUrl: pageThumbnailUrl,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      '@id': `${origin}/#page-thumbnail`,
      url: pageThumbnailUrl,
      contentUrl: pageThumbnailUrl,
      thumbnailUrl: pageThumbnailUrl,
      encodingFormat: 'image/webp',
      width: 500,
      height: 348,
      about: { '@id': personId },
      name: `${profile.name} — Official Preview`,
      caption: `Portfolio and music preview thumbnail for ${profile.name} with CompatibleCreative.`,
    },
  };

  const personNode = {
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    alternateName: ['CompatibleCreative', 'Compatible Creative', 'Compatible Music'],
    jobTitle: profile.tagline,
    description: profile.bio,
    url: `${origin}/`,
    mainEntityOfPage: { '@id': webpageId },
    email: `mailto:${profile.email}`,
    image: Array.from(new Set([heroWebpUrl, ...shootWebpUrls])),
    homeLocation: {
      '@type': 'Place',
      name: profile.location,
    },
    worksFor: { '@id': orgId },
    affiliation: { '@id': orgId },
    knowsAbout: profile.targetKeywords,
    sameAs: profile.sameAs.filter(Boolean),
  };

  const galleryNode = {
    '@type': 'ImageGallery',
    '@id': `${origin}/#lookbook`,
    name: `${profile.name} — Lookbook & Runway Archive`,
    about: { '@id': personId },
    publisher: { '@id': orgId },
    associatedMedia: shoots.map((shoot) => {
      const contentUrl = toPreferredWebpUrl(shoot.imageUrl, origin);
      const isWebp = contentUrl.endsWith('.webp');
      return {
        '@type': 'ImageObject',
        name: shoot.title,
        caption: shoot.caption,
        description: shoot.altText,
        url: contentUrl,
        contentUrl,
        ...(isWebp ? { encodingFormat: 'image/webp' } : {}),
        acquireLicensePage: `${origin}/#comp-card`,
        copyrightNotice: `© 2026 ${profile.name} / ${profile.agency}`,
        creditText: `${profile.name} · ${shoot.photographer}`,
        representativeOfPage: true,
        about: { '@id': personId },
        creator: {
          '@type': 'Person',
          name: profile.name,
        },
        contentLocation: {
          '@type': 'Place',
          name: shoot.location,
        },
        keywords: shoot.seoKeywords.join(', '),
      };
    }),
  };

  const faqNode = {
    '@type': 'FAQPage',
    '@id': `${origin}/#faq`,
    mainEntity: COMPATIBLE_CREATIVE_FAQ.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const blogNode = {
    '@type': 'Blog',
    '@id': `${origin}/blog`,
    name: 'Compatible Creative Blog — Sebastian Markiewicz',
    url: `${origin}/blog`,
    author: { '@id': personId },
    publisher: { '@id': orgId },
    blogPost: articles.map((article) => {
      const featuredUrls = (article.featuredImages || []).map((img) =>
        toPreferredWebpUrl(img.url, origin)
      );
      const linkedImages =
        featuredUrls.length > 0
          ? featuredUrls
          : shoots
              .filter((s) => article.linkedShootIds.includes(s.id))
              .map((s) => toPreferredWebpUrl(s.imageUrl, origin));
      return {
        '@type': 'BlogPosting',
        '@id': `${origin}/blog/${article.slug}`,
        headline: article.title,
        description: article.metaDescription,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        keywords: [
          'Sebastian Markiewicz',
          article.targetKeyword,
          'CompatibleCreative',
          'Compatible Creative',
          'Compatible Music',
        ].join(', '),
        image: linkedImages.length > 0 ? linkedImages : [heroWebpUrl],
        author: { '@id': personId },
        publisher: { '@id': orgId },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${origin}/blog/${article.slug}`,
        },
      };
    }),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [personNode, webPageNode, websiteNode, organizationNode, galleryNode, faqNode, blogNode],
  };
}

export function syncDocumentSeo(
  profile: ModelProfile,
  shoots: PortfolioShoot[],
  articles: JournalArticle[],
  activeArticle?: JournalArticle | null,
  isBlogIndex?: boolean,
  isGalleryPage?: boolean
) {
  if (typeof document === 'undefined') return;

  const origin = window.location.origin;
  const canonicalUrl = `${origin}${window.location.pathname}`;
  const articleLeadShoot = activeArticle
    ? shoots.find((s) => activeArticle.linkedShootIds.includes(s.id))
    : undefined;
  const leadImageRaw =
    activeArticle?.featuredImages?.[0]?.url || articleLeadShoot?.imageUrl || profile.heroImage;
  const leadImageUrl = toPreferredWebpUrl(leadImageRaw, origin);

  const pageTitle = activeArticle
    ? `${activeArticle.title} | Compatible Creative`
    : isGalleryPage
    ? `Instagram Gallery — ${profile.name} | CompatibleCreative`
    : isBlogIndex
    ? `Journal & Writing — ${profile.name} | Compatible Creative`
    : profile.seoTitle;

  const pageDescription = activeArticle
    ? activeArticle.metaDescription
    : isGalleryPage
    ? `Automatic Instagram gallery stream from @compatiblecreativemodels featuring runway frames, casting portraits, and Compatible Music artwork for ${profile.name}.`
    : isBlogIndex
    ? `Runway and casting notes, Compatible Music highlights, and separate Satire & Personal Writing by ${profile.name}.`
    : profile.seoDescription;

  document.title = pageTitle;
  setMetaContent('meta[name="description"]', 'name', 'description', pageDescription);
  setMetaContent('meta[name="keywords"]', 'name', 'keywords', profile.targetKeywords.join(', '));
  setMetaContent(
    'meta[name="thumbnail"]',
    'name',
    'thumbnail',
    activeArticle ? leadImageUrl : `${origin}/assets/aistudio/image_62db7773.webp`
  );
  setMetaContent('meta[property="og:type"]', 'property', 'og:type', activeArticle ? 'article' : 'website');
  setMetaContent('meta[property="og:title"]', 'property', 'og:title', pageTitle);
  setMetaContent('meta[property="og:description"]', 'property', 'og:description', pageDescription);
  setMetaContent('meta[property="og:site_name"]', 'property', 'og:site_name', profile.name);
  setMetaContent('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaContent('meta[property="og:image"]', 'property', 'og:image', leadImageUrl);
  if (activeArticle) {
    setMetaContent('meta[property="article:published_time"]', 'property', 'article:published_time', activeArticle.publishedAt);
  }
  setMetaContent('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
  setMetaContent('meta[name="twitter:description"]', 'name', 'twitter:description', pageDescription);
  setMetaContent('meta[name="twitter:image"]', 'name', 'twitter:image', leadImageUrl);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  let scriptEl = document.getElementById('portfolio-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'portfolio-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(buildJsonLdPayload(profile, shoots, articles, origin), null, 2);
}

export function generateSitemapXml(origin: string, articles: JournalArticle[]) {
  const today = new Date().toISOString().split('T')[0];
  const articleUrls = articles
    .map(
      (a) => `  <url>
    <loc>${origin}/blog/${a.slug}</loc>
    <lastmod>${a.publishedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${origin}/blog</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
${articleUrls}
</urlset>`;
}
