export const INSTAGRAM_HANDLE = '@compatiblecreativemodels';
export const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/compatiblecreativemodels/';
export const DEFAULT_SITE_ORIGIN = 'https://compatible-creative-models.vercel.app';

export interface InstagramCampaignPostTemplate {
  id: string;
  slotIndex: number;
  title: string;
  pillar: 'Brand Launch' | 'Runway' | 'Compatible Music' | 'Casting' | 'Satire Teaser';
  imagePath: string;
  width: number;
  height: number;
  aspectRatio: '1:1' | '4:5';
  targetPathOrUrl: string;
  altText: string;
  captionBody: string;
  hashtags: string[];
  isSatire?: boolean;
}

export interface ScheduledInstagramPost extends InstagramCampaignPostTemplate {
  imageUrl: string;
  targetUrl: string;
  caption: string;
  fullCaptionWithTags: string;
  scheduledAt: string;
  isTodayFeatured: boolean;
}

export const INSTAGRAM_CAMPAIGN_TEMPLATES: InstagramCampaignPostTemplate[] = [
  {
    id: 'ig-00-nyfw-red-mesh',
    slotIndex: 0,
    title: 'Red Mesh Runway — NYFW Walk',
    pillar: 'Runway',
    imagePath: '/assets/instagram/ig_00_nyfw_red_mesh.jpg',
    width: 1080,
    height: 1350,
    aspectRatio: '4:5',
    targetPathOrUrl: '/#comp-card',
    altText:
      'Sebastian Markiewicz walking a glossy dark New York Fashion Week runway wearing a red fishnet tank top, distressed denim micro-shorts, and red patent platform heels.',
    captionBody:
      'Red Mesh Runway — NYFW Walk.\n\nFull-length catwalk frame under blue stage lighting and backlit LED signage, now featured on the main portfolio and Comp Card at compatible-creative-models.vercel.app.\n\nFollow @compatiblecreativemodels & explore compatiblecreative.co.uk.\n\nDirect Booking (LDN · WAW · NYC): sebastian@compatiblecreative.com',
    hashtags: [
      '#SebastianMarkiewicz',
      '#CompatibleCreativeModels',
      '#CompatibleCreative',
      '#NYFW',
      '#RunwayWalk',
      '#EditorialFashion',
    ],
  },
  {
    id: 'ig-01-evolution-portrait',
    slotIndex: 1,
    title: 'Expanding the Canvas — @compatiblecreativemodels',
    pillar: 'Brand Launch',
    imagePath: '/assets/instagram/ig_01_evolution_portrait.jpg',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    targetPathOrUrl: '/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz',
    altText: 'High-contrast crimson and black ink portrait of founder Sebastian Markiewicz from the official compatiblecreative.co.uk archive.',
    captionBody:
      'Expanding the canvas with @compatiblecreativemodels — a curated showcase for portraiture, runway concepts, and emerging talent linked to CompatibleCreative (compatiblecreative.co.uk), founded by Sebastian Markiewicz.\n\nRead the full feature at the link in bio and explore compatiblecreative.co.uk.\n\nArt & Studio: art@compatiblecreative.co.uk\nDirect Booking: sebastian@compatiblecreative.com',
    hashtags: [
      '#CompatibleCreativeModels',
      '#SebastianMarkiewicz',
      '#CompatibleCreative',
      '#EditorialPhotography',
      '#TalentDiscovery',
      '#CreativeDirection',
    ],
  },
  {
    id: 'ig-02-london-runway',
    slotIndex: 1,
    title: 'Vertical LED — London Catwalk Presentation',
    pillar: 'Runway',
    imagePath: '/assets/instagram/ig_02_london_runway.jpg',
    width: 1080,
    height: 1350,
    aspectRatio: '4:5',
    targetPathOrUrl: '/blog/compatible-creative-sebastian-markiewicz-catwalk-runway-notes',
    altText: 'Sebastian Markiewicz walking a dark reflective catwalk wearing a lime-green athletic singlet between vertical LED columns.',
    captionBody:
      'Vertical LED — London Catwalk Presentation.\n\nHolding clean line and relaxed pacing under stark stage columns in technical athleticwear. Full lookbook, measurements (183 cm / 6\'0"), and Comp Card available via link in bio.\n\nDirect Booking (LDN · WAW · NYC): sebastian@compatiblecreative.com',
    hashtags: [
      '#SebastianMarkiewicz',
      '#CompatibleCreative',
      '#LondonRunway',
      '#MenswearModel',
      '#Athleticwear',
      '#CatwalkPhotography',
    ],
  },
  {
    id: 'ig-03-cmp049-release',
    slotIndex: 2,
    title: 'Compatible Music — CMP049: Moving Forward / Helios Rising',
    pillar: 'Compatible Music',
    imagePath: '/assets/instagram/ig_03_cmp049_release.jpg',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    targetPathOrUrl: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
    altText: 'Brutalist monochrome cover artwork for CMP049 Moving Forward / Helios Rising featuring remixes by Sebastian Markiewicz on Compatible Music.',
    captionBody:
      'Compatible Music — CMP049: Moving Forward / Helios Rising.\n\nDeep, hypnotic electronic soundscapes bridging club culture and visual direction. Stream Sebastian Markiewicz on Spotify, Beatport, and SoundCloud, and browse the full album archive at compatiblecreative.co.uk/albums/compatible-music/.\n\nMusic & Licensing: music@compatiblecreative.co.uk',
    hashtags: [
      '#CompatibleMusic',
      '#SebastianMarkiewicz',
      '#CompatibleCreative',
      '#ProgressiveHouse',
      '#UndergroundTechno',
      '#Beatport',
    ],
  },
  {
    id: 'ig-04-sportswear-casting',
    slotIndex: 3,
    title: 'Warm Practical — Sportswear Casting Portrait',
    pillar: 'Casting',
    imagePath: '/assets/instagram/ig_04_sportswear_casting.jpg',
    width: 1080,
    height: 1350,
    aspectRatio: '4:5',
    targetPathOrUrl: '/#comp-card',
    altText: 'Full-length portrait of Sebastian Markiewicz standing beside warm lamp light in a bright green athletic singlet with white trim.',
    captionBody:
      'Unretouched casting study in warm practical light — natural posture, athletic cut, and full-length proportions.\n\nSpecs: 183 cm / 6\'0" · Chest 104 cm · Waist 84 cm · Hip 100 cm · Shoe EU 44 / US 10.5.\n\nDownload the Comp Card or inquire directly: sebastian@compatiblecreative.com',
    hashtags: [
      '#SebastianMarkiewicz',
      '#CompatibleCreativeModels',
      '#CastingPolaroid',
      '#SportswearModel',
      '#LondonModels',
      '#CompCard',
    ],
  },
  {
    id: 'ig-05-cmp048-tremor',
    slotIndex: 4,
    title: 'Compatible Music — CMP048: R.E.C. Tremor EP',
    pillar: 'Compatible Music',
    imagePath: '/assets/instagram/ig_05_cmp048_tremor.jpg',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    targetPathOrUrl: 'https://www.beatport.com/artist/sebastian-markiewicz/311129',
    altText: 'Terracotta desert landscape sleeve artwork for CMP048 R.E.C. Tremor EP featuring remixes from Sebastian Markiewicz and Dj Samer on Compatible Music.',
    captionBody:
      'Archive spotlight: CMP048 — R.E.C. Tremor EP with remixes from Sebastian Markiewicz and Dj Samer on Compatible Music.\n\nArtwork, sound, and curation under one roof at CompatibleCreative. Find Sebastian Markiewicz Music & Downloads on Beatport and mixes on SoundCloud.\n\nLicensing: music@compatiblecreative.co.uk',
    hashtags: [
      '#CompatibleMusic',
      '#SebastianMarkiewicz',
      '#CompatibleCreative',
      '#DeepHouse',
      '#SoundCloud',
      '#AlbumArtwork',
    ],
  },
  {
    id: 'ig-06-compatible-music-emblem',
    slotIndex: 5,
    title: 'Compatible Music — Independent Since 2013',
    pillar: 'Brand Launch',
    imagePath: '/assets/instagram/ig_06_compatible_music_emblem.jpg',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    targetPathOrUrl: 'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    altText: 'Minimalist concentric grey arc emblem of Compatible Music on deep charcoal background.',
    captionBody:
      'Founded in Manchester in 2013, Compatible Music laid the foundation for everything CompatibleCreative and Compatible-Creative-Models build today: rhythm, lighting, atmosphere, and authentic talent curation.\n\nListen to Sebastian Markiewicz on Spotify and explore the studio archive at compatiblecreative.co.uk.\n\nArt: art@compatiblecreative.co.uk · Music: music@compatiblecreative.co.uk',
    hashtags: [
      '#CompatibleCreative',
      '#CompatibleMusic',
      '#SebastianMarkiewicz',
      '#SpotifyArtist',
      '#CreativeStudio',
      '#IndependentLabel',
    ],
  },
  {
    id: 'ig-07-nyfw-satire',
    slotIndex: 6,
    title: 'Satire & Humor — Silent Night, Loud Sequin',
    pillar: 'Satire Teaser',
    imagePath: '/assets/instagram/ig_07_nyfw_satire.jpg',
    width: 1080,
    height: 1350,
    aspectRatio: '4:5',
    targetPathOrUrl: '/blog/tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut',
    altText: 'Satirical fashion runway visual featuring Sebastian Markiewicz walking a glossy black New York catwalk in red sequined briefs and sneakers.',
    captionBody:
      '[Satire & Personal Writing] "Silent Night, Loud Sequin" — a tongue-in-cheek fashion dispatch imagining holiday intimate apparel visible from international airspace.\n\nRead the full satirical column in the separate Satire & Personal Writing section of the journal (link in bio).',
    hashtags: [
      '#FashionSatire',
      '#SebastianMarkiewicz',
      '#CompatibleCreative',
      '#RunwayHumor',
      '#EditorialWriting',
      '#NYFWParody',
    ],
    isSatire: true,
  },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeCsvCell(val: string): string {
  const safe = val.replace(/\r?\n/g, '\\n').replace(/"/g, '""');
  return `"${safe}"`;
}

function getUtcDayNumber(date: Date): number {
  return Math.floor(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) /
      (24 * 60 * 60 * 1000)
  );
}

export function getScheduledInstagramPosts(
  origin = DEFAULT_SITE_ORIGIN,
  now = new Date()
): ScheduledInstagramPost[] {
  const base = origin.replace(/\/+$/, '');
  const total = INSTAGRAM_CAMPAIGN_TEMPLATES.length;
  const activeIdx = getUtcDayNumber(now) % total;

  const baseMidnightUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
    11,
    0,
    0
  );

  // Put today's rotating post first, followed by the upcoming 6 days
  return Array.from({ length: total }, (_, offset) => {
    const idx = (activeIdx + offset) % total;
    const tpl = INSTAGRAM_CAMPAIGN_TEMPLATES[idx];
    const targetUrl = tpl.targetPathOrUrl.startsWith('http')
      ? tpl.targetPathOrUrl
      : `${base}${tpl.targetPathOrUrl}`;
    const fullCaptionWithTags = `${tpl.captionBody}\n\n${tpl.hashtags.join(' ')}`;
    const scheduledDate = new Date(baseMidnightUtc + offset * 24 * 60 * 60 * 1000);

    return {
      ...tpl,
      imageUrl: `${base}${tpl.imagePath}`,
      targetUrl,
      caption: tpl.captionBody,
      fullCaptionWithTags,
      scheduledAt: scheduledDate.toISOString(),
      isTodayFeatured: offset === 0,
    };
  });
}

export function getNextScheduledInstagramPost(
  origin = DEFAULT_SITE_ORIGIN,
  now = new Date()
): ScheduledInstagramPost {
  return getScheduledInstagramPosts(origin, now)[0];
}

export function buildInstagramCampaignFeedJson(
  origin = DEFAULT_SITE_ORIGIN,
  now = new Date()
) {
  const base = origin.replace(/\/+$/, '');
  const posts = getScheduledInstagramPosts(base, now);
  return {
    schemaVersion: '1.0.0',
    campaignName: 'CompatibleCreative & Sebastian Markiewicz — Automated Instagram Campaign',
    account: INSTAGRAM_HANDLE,
    profileUrl: INSTAGRAM_PROFILE_URL,
    cadence: 'daily (11:00 UTC)',
    generatedAt: now.toISOString(),
    feedUrls: {
      json: `${base}/instagram-feed.json`,
      rss: `${base}/instagram-feed.xml`,
      csv: `${base}/instagram-campaign.csv`,
      cronEndpoint: `${base}/api/cron/instagram-post`,
    },
    automationModes: [
      'Meta Instagram Graph API (IG_MODELS_USER_ID/IG_USER_ID + IG_MODELS_ACCESS_TOKEN/IG_ACCESS_TOKEN in server environment)',
      'Automated RSS or JSON feed bridge via Behold.so, RSS.app, or Zapier (IG_MODELS_FEED_URL / INSTAGRAM_FEED_URL in server environment)',
      'Webhook automation via Zapier, Make, or Buffer (INSTAGRAM_WEBHOOK_URL in server environment)',
      'RSS-to-Instagram autoposting via Buffer, Metricool, or Later using /instagram-feed.xml',
    ],
    totalPostsInRotation: posts.length,
    nextPost: posts[0],
    queue: posts,
  };
}

export function buildInstagramCampaignRssXml(
  origin = DEFAULT_SITE_ORIGIN,
  now = new Date()
): string {
  const base = origin.replace(/\/+$/, '');
  const posts = getScheduledInstagramPosts(base, now);
  // RSS items should have recent past/current pubDate so RSS-to-IG tools pick up today's item immediately
  const nowMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 11, 0, 0);

  const itemsXml = posts
    .map((post, idx) => {
      const pubDate = new Date(nowMs - idx * 24 * 60 * 60 * 1000).toUTCString();
      const guid = `${post.id}-${new Date(nowMs - idx * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(post.targetUrl)}</link>
      <guid isPermaLink="false">${escapeXml(guid)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.pillar)}</category>
      <description>${escapeXml(post.fullCaptionWithTags)}</description>
      <enclosure url="${escapeXml(post.imageUrl)}" type="image/jpeg" length="150000" />
      <media:content url="${escapeXml(post.imageUrl)}" medium="image" type="image/jpeg" width="${post.width}" height="${post.height}" />
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>CompatibleCreative (${INSTAGRAM_HANDLE}) — Automated Instagram Campaign Feed</title>
    <link>${escapeXml(INSTAGRAM_PROFILE_URL)}</link>
    <atom:link href="${escapeXml(base)}/instagram-feed.xml" rel="self" type="application/rss+xml" />
    <description>Daily rotating JPEG campaign feed with captions, hashtags, and alt text for Sebastian Markiewicz and CompatibleCreative (${INSTAGRAM_HANDLE}).</description>
    <ttl>1440</ttl>
    <lastBuildDate>${now.toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;
}

export function buildInstagramCampaignCsv(
  origin = DEFAULT_SITE_ORIGIN,
  now = new Date()
): string {
  const posts = getScheduledInstagramPosts(origin, now);
  const header = [
    'scheduled_at',
    'title',
    'pillar',
    'aspect_ratio',
    'image_url',
    'target_url',
    'alt_text',
    'caption',
  ].join(',');
  const rows = posts.map((p) =>
    [
      escapeCsvCell(p.scheduledAt),
      escapeCsvCell(p.title),
      escapeCsvCell(p.pillar),
      escapeCsvCell(p.aspectRatio),
      escapeCsvCell(p.imageUrl),
      escapeCsvCell(p.targetUrl),
      escapeCsvCell(p.altText),
      escapeCsvCell(p.fullCaptionWithTags),
    ].join(',')
  );
  return [header, ...rows].join('\n') + '\n';
}
