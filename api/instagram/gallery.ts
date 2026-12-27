import type { IncomingMessage, ServerResponse } from 'http';

const DEFAULT_ORIGIN = 'https://compatible-creative-models.vercel.app';
const INSTAGRAM_HANDLE = '@compatiblecreativemodels';
const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/compatiblecreativemodels/';

const FALLBACK_POSTS = [
  {
    id: 'ig-00-nyfw-red-mesh',
    title: 'Red Mesh Runway — NYFW Walk',
    pillar: 'Runway',
    imageUrl: '/assets/instagram/ig_00_nyfw_red_mesh.jpg',
    targetPathOrUrl: '/#comp-card',
    altText:
      'Sebastian Markiewicz walking a glossy dark New York Fashion Week runway wearing a red fishnet tank top, distressed denim micro-shorts, and red patent platform heels.',
    caption:
      'Red Mesh Runway — NYFW Walk. Full-length catwalk frame under blue stage lighting and backlit LED signage, now featured on the main portfolio and Comp Card.\n\nFollow @compatiblecreativemodels & explore compatiblecreative.co.uk.',
    hashtags: ['#SebastianMarkiewicz', '#CompatibleCreativeModels', '#CompatibleCreative', '#NYFW', '#RunwayWalk'],
  },
  {
    id: 'ig-01-evolution-portrait',
    title: 'Expanding the Canvas — @compatiblecreativemodels',
    pillar: 'Brand Launch',
    imageUrl: '/assets/instagram/ig_01_evolution_portrait.jpg',
    targetPathOrUrl: '/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz',
    altText: 'High-contrast crimson and black ink portrait of founder Sebastian Markiewicz from the official compatiblecreative.co.uk archive.',
    caption: 'Expanding the canvas with @compatiblecreativemodels — a curated showcase for portraiture, runway concepts, and emerging talent linked to CompatibleCreative (compatiblecreative.co.uk), founded by Sebastian Markiewicz.\n\nArt & Studio: art@compatiblecreative.co.uk\nDirect Booking: sebastian@compatiblecreative.com',
    hashtags: ['#CompatibleCreativeModels', '#SebastianMarkiewicz', '#CompatibleCreative', '#EditorialPhotography', '#TalentDiscovery'],
  },
  {
    id: 'ig-02-london-runway',
    title: 'Vertical LED — London Catwalk Presentation',
    pillar: 'Runway',
    imageUrl: '/assets/instagram/ig_02_london_runway.jpg',
    targetPathOrUrl: '/blog/compatible-creative-sebastian-markiewicz-catwalk-runway-notes',
    altText: 'Sebastian Markiewicz walking a dark reflective catwalk wearing a lime-green athletic singlet between vertical LED columns.',
    caption: 'Vertical LED — London Catwalk Presentation. Full lookbook, measurements (183 cm / 6\'0"), and Comp Card available via link in bio.',
    hashtags: ['#SebastianMarkiewicz', '#CompatibleCreative', '#LondonRunway', '#MenswearModel'],
  },
  {
    id: 'ig-03-cmp049-release',
    title: 'Compatible Music — CMP049: Moving Forward / Helios Rising',
    pillar: 'Compatible Music',
    imageUrl: '/assets/instagram/ig_03_cmp049_release.jpg',
    targetPathOrUrl: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
    altText: 'Brutalist monochrome cover artwork for CMP049 Moving Forward / Helios Rising featuring remixes by Sebastian Markiewicz on Compatible Music.',
    caption: 'Compatible Music — CMP049: Moving Forward / Helios Rising. Browse the full album archive at compatiblecreative.co.uk/albums/compatible-music/.',
    hashtags: ['#CompatibleMusic', '#SebastianMarkiewicz', '#CompatibleCreative', '#Beatport'],
  },
  {
    id: 'ig-04-sportswear-casting',
    title: 'Warm Practical — Sportswear Casting Portrait',
    pillar: 'Casting',
    imageUrl: '/assets/instagram/ig_04_sportswear_casting.jpg',
    targetPathOrUrl: '/#comp-card',
    altText: 'Full-length portrait of Sebastian Markiewicz standing beside warm lamp light in a bright green athletic singlet with white trim.',
    caption: 'Unretouched casting study in warm practical light — natural posture, athletic cut, and full-length proportions.',
    hashtags: ['#SebastianMarkiewicz', '#CompatibleCreativeModels', '#CastingPolaroid', '#CompCard'],
  },
  {
    id: 'ig-05-cmp048-tremor',
    title: 'Compatible Music — CMP048: R.E.C. Tremor EP',
    pillar: 'Compatible Music',
    imageUrl: '/assets/instagram/ig_05_cmp048_tremor.jpg',
    targetPathOrUrl: 'https://www.beatport.com/artist/sebastian-markiewicz/311129',
    altText: 'Terracotta desert landscape sleeve artwork for CMP048 R.E.C. Tremor EP featuring remixes from Sebastian Markiewicz and Dj Samer on Compatible Music.',
    caption: 'Archive spotlight: CMP048 — R.E.C. Tremor EP with remixes from Sebastian Markiewicz and Dj Samer on Compatible Music.',
    hashtags: ['#CompatibleMusic', '#SebastianMarkiewicz', '#CompatibleCreative', '#SoundCloud'],
  },
  {
    id: 'ig-06-compatible-music-emblem',
    title: 'Compatible Music — Independent Since 2013',
    pillar: 'Brand Launch',
    imageUrl: '/assets/instagram/ig_06_compatible_music_emblem.jpg',
    targetPathOrUrl: 'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    altText: 'Minimalist concentric grey arc emblem of Compatible Music on deep charcoal background.',
    caption: 'Founded in Manchester in 2013, Compatible Music laid the foundation for CompatibleCreative and Compatible-Creative-Models.',
    hashtags: ['#CompatibleCreative', '#CompatibleMusic', '#SebastianMarkiewicz', '#CreativeStudio'],
  },
  {
    id: 'ig-07-nyfw-satire',
    title: 'Satire & Humor — Silent Night, Loud Sequin',
    pillar: 'Satire Teaser',
    imageUrl: '/assets/instagram/ig_07_nyfw_satire.jpg',
    targetPathOrUrl: '/blog/tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut',
    altText: 'Satirical fashion runway visual featuring Sebastian Markiewicz walking a glossy black New York catwalk in red sequined briefs and sneakers.',
    caption: '[Satire & Personal Writing] "Silent Night, Loud Sequin" — tongue-in-cheek fashion dispatch.',
    hashtags: ['#FashionSatire', '#SebastianMarkiewicz', '#CompatibleCreative'],
    isSatire: true,
  },
];

function decodeXmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function stripHtml(str: string): string {
  return decodeXmlEntities(str)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function isSafeExternalUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
    const host = u.hostname.toLowerCase();
    return host !== 'localhost' && host !== '127.0.0.1' && host !== '0.0.0.0' && !host.endsWith('.local');
  } catch {
    return false;
  }
}

function resolveOrigin(req: IncomingMessage): string {
  const configured = process.env.SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  const forwardedHost = req.headers['x-forwarded-host'];
  const host = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) || req.headers.host;
  if (host && !host.startsWith('localhost') && !host.startsWith('127.0.0.1')) {
    const protoHeader = req.headers['x-forwarded-proto'];
    const proto = (Array.isArray(protoHeader) ? protoHeader[0] : protoHeader) || 'https';
    return `${proto}://${host}`;
  }
  return DEFAULT_ORIGIN;
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=1800');

  const origin = resolveOrigin(req);
  const igUserId = (process.env.IG_MODELS_USER_ID || process.env.IG_USER_ID)?.trim();
  const igAccessToken = (process.env.IG_MODELS_ACCESS_TOKEN || process.env.IG_ACCESS_TOKEN)?.trim();
  const igFeedUrl = (process.env.IG_MODELS_FEED_URL || process.env.INSTAGRAM_FEED_URL)?.trim();

  if (igUserId && igAccessToken) {
    try {
      const apiUrl = `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=18&access_token=${encodeURIComponent(igAccessToken)}`;
      const apiRes = await fetch(apiUrl);
      const payload = (await apiRes.json()) as {
        data?: Array<{
          id: string;
          caption?: string;
          media_type?: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
          media_url?: string;
          thumbnail_url?: string;
          permalink?: string;
          timestamp?: string;
        }>;
      };
      if (apiRes.ok && Array.isArray(payload.data) && payload.data.length > 0) {
        const items = payload.data
          .filter((m) => m.media_url || m.thumbnail_url)
          .map((m) => {
            const rawCaption = (m.caption || '').trim();
            const lines = rawCaption.split(/\r?\n/).filter(Boolean);
            const title = (lines[0] || `${INSTAGRAM_HANDLE} Post`).slice(0, 90);
            const hashtags = rawCaption.match(/#[A-Za-z0-9_]+/g) || [];
            return {
              id: m.id,
              title,
              pillar: 'Instagram',
              imageUrl: m.media_type === 'VIDEO' ? m.thumbnail_url || m.media_url : m.media_url,
              altText: title,
              caption: rawCaption.replace(/#[A-Za-z0-9_]+/g, '').trim(),
              hashtags,
              permalink: m.permalink || INSTAGRAM_PROFILE_URL,
              timestamp: m.timestamp || new Date().toISOString(),
              mediaType: m.media_type || 'IMAGE',
            };
          });
        if (items.length > 0) {
          res.statusCode = 200;
          res.end(JSON.stringify({ source: 'instagram_live', account: INSTAGRAM_HANDLE, profileUrl: INSTAGRAM_PROFILE_URL, items }));
          return;
        }
      }
    } catch {
      // Fall through to external feed bridge or campaign rotation
    }
  }

  if (igFeedUrl && isSafeExternalUrl(igFeedUrl)) {
    try {
      const feedRes = await fetch(igFeedUrl, { headers: { Accept: 'application/json, application/rss+xml, application/xml, text/xml' } });
      if (feedRes.ok) {
        const contentType = (feedRes.headers.get('content-type') || '').toLowerCase();
        const rawText = await feedRes.text();
        let items: Array<Record<string, unknown>> = [];

        if (contentType.includes('json') || rawText.trim().startsWith('{') || rawText.trim().startsWith('[')) {
          const json = JSON.parse(rawText) as unknown;
          const list = Array.isArray(json)
            ? json
            : Array.isArray((json as { posts?: unknown[] }).posts)
            ? (json as { posts: unknown[] }).posts
            : Array.isArray((json as { items?: unknown[] }).items)
            ? (json as { items: unknown[] }).items
            : Array.isArray((json as { data?: unknown[] }).data)
            ? (json as { data: unknown[] }).data
            : [];
          items = list
            .map((entry, i) => {
              const e = entry as Record<string, unknown>;
              const sizes = e.sizes as Record<string, { mediaUrl?: string }> | undefined;
              const imageUrl =
                (typeof e.mediaUrl === 'string' && e.mediaUrl) ||
                (typeof e.media_url === 'string' && e.media_url) ||
                (typeof e.thumbnailUrl === 'string' && e.thumbnailUrl) ||
                (typeof e.thumbnail_url === 'string' && e.thumbnail_url) ||
                sizes?.large?.mediaUrl ||
                sizes?.medium?.mediaUrl ||
                (typeof e.image === 'string' && e.image) ||
                ((e.enclosure as { url?: string } | undefined)?.url) ||
                '';
              if (!imageUrl) return null;
              const rawCaption = String(e.prunedCaption || e.caption || e.content_text || e.summary || e.description || e.title || '').trim();
              const cleanCaption = stripHtml(rawCaption);
              const title = String(e.title ? stripHtml(String(e.title)) : cleanCaption.split(/\r?\n/)[0] || `${INSTAGRAM_HANDLE} Post`).slice(0, 90);
              const hashtags = Array.isArray(e.hashtags)
                ? e.hashtags.map((h) => (String(h).startsWith('#') ? String(h) : `#${String(h)}`))
                : cleanCaption.match(/#[A-Za-z0-9_]+/g) || [];
              return {
                id: String(e.id || e.guid || `ig-feed-${i}`),
                title,
                pillar: 'Instagram',
                imageUrl,
                altText: title,
                caption: cleanCaption.replace(/#[A-Za-z0-9_]+/g, '').trim(),
                hashtags,
                permalink: String(e.permalink || e.url || e.link || INSTAGRAM_PROFILE_URL),
                timestamp: String(e.timestamp || e.date_published || e.pubDate || new Date().toISOString()),
                mediaType: 'IMAGE',
              };
            })
            .filter((x): x is NonNullable<typeof x> => x !== null)
            .slice(0, 18);
        } else {
          const itemMatches = rawText.match(/<item[\s\S]*?<\/item>/gi) || [];
          items = itemMatches
            .map((block, i) => {
              const grab = (re: RegExp) => block.match(re)?.[1] || '';
              const rawTitle = stripHtml(grab(/<title[^>]*>([\s\S]*?)<\/title>/i));
              const rawDesc = grab(/<description[^>]*>([\s\S]*?)<\/description>/i);
              const mediaUrl =
                grab(/<media:content[^>]*url=["']([^"']+)["']/i) ||
                grab(/<enclosure[^>]*url=["']([^"']+)["']/i) ||
                grab(/<img[^>]*src=["']([^"']+)["']/i);
              if (!mediaUrl) return null;
              const cleanCaption = stripHtml(rawDesc || rawTitle);
              const title = (rawTitle || cleanCaption.split(/\r?\n/)[0] || `${INSTAGRAM_HANDLE} Post`).slice(0, 90);
              return {
                id: decodeXmlEntities(grab(/<guid[^>]*>([\s\S]*?)<\/guid>/i)) || `ig-rss-${i}`,
                title,
                pillar: 'Instagram',
                imageUrl: decodeXmlEntities(mediaUrl),
                altText: title,
                caption: cleanCaption.replace(/#[A-Za-z0-9_]+/g, '').trim(),
                hashtags: cleanCaption.match(/#[A-Za-z0-9_]+/g) || [],
                permalink: decodeXmlEntities(grab(/<link[^>]*>([\s\S]*?)<\/link>/i)) || INSTAGRAM_PROFILE_URL,
                timestamp: decodeXmlEntities(grab(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i)) || new Date().toISOString(),
                mediaType: 'IMAGE',
              };
            })
            .filter((x): x is NonNullable<typeof x> => x !== null)
            .slice(0, 18);
        }

        if (items.length > 0) {
          res.statusCode = 200;
          res.end(JSON.stringify({ source: 'instagram_feed', account: INSTAGRAM_HANDLE, profileUrl: INSTAGRAM_PROFILE_URL, items }));
          return;
        }
      }
    } catch {
      // Fall through to rotating fallback
    }
  }

  const now = new Date();
  const utcDay = Math.floor(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / (24 * 60 * 60 * 1000));
  const activeIdx = utcDay % FALLBACK_POSTS.length;
  const baseMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 11, 0, 0);

  const orderedFallback = [
    FALLBACK_POSTS[0],
    ...Array.from({ length: FALLBACK_POSTS.length - 1 }, (_, offset) => {
      const rest = FALLBACK_POSTS.slice(1);
      return rest[(activeIdx + offset) % rest.length];
    }),
  ];

  const items = orderedFallback.map((p, offset) => {
    const permalink = p.targetPathOrUrl.startsWith('http') ? p.targetPathOrUrl : `${origin}${p.targetPathOrUrl}`;
    return {
      id: p.id,
      title: p.title,
      pillar: p.pillar,
      imageUrl: p.imageUrl,
      altText: p.altText,
      caption: p.caption,
      hashtags: p.hashtags,
      permalink,
      timestamp: new Date(baseMs - offset * 24 * 60 * 60 * 1000).toISOString(),
      mediaType: 'IMAGE',
      isSatire: p.isSatire,
    };
  });

  res.statusCode = 200;
  res.end(JSON.stringify({ source: 'campaign_feed', account: INSTAGRAM_HANDLE, profileUrl: INSTAGRAM_PROFILE_URL, items }));
}
