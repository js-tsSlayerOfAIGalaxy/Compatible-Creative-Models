import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import {
  COMPATIBLE_CREATIVE_FAQ,
  DEFAULT_ARTICLES,
  DEFAULT_PROFILE,
  DEFAULT_SHOOTS,
  OTHER_WORK_LINKS,
} from './src/data/defaultPortfolio.ts';
import {
  buildAiFeedDocument,
  buildAiFeedJsonl,
  buildAnnIndex,
  buildKnowledgeTriplesJsonl,
  buildLlmsFullMarkdown,
  buildTrainingDatasetJsonl,
  buildWellKnownManifest,
  queryAnnIndex,
} from './src/utils/annFeedBuilder.ts';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_PROFILE_URL,
  buildInstagramCampaignCsv,
  buildInstagramCampaignFeedJson,
  buildInstagramCampaignRssXml,
  getNextScheduledInstagramPost,
  getScheduledInstagramPosts,
} from './src/utils/instagramCampaign.ts';

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';
const INTERVAL_24H_MS = 24 * 60 * 60 * 1000;

const REQUIRED_KEYWORDS = [
  'Sebastian Markiewicz',
  'CompatibleCreative',
  'Compatible Creative',
  'https://www.compatiblecreative.co.uk',
  'Compatible Music - CompatibleCreative',
  'Compatible Music',
];

const MUSIC_CATALOG_ITEMS = [
  {
    id: 'https://www.beatport.com/artist/sebastian-markiewicz/311129',
    title: 'Sebastian Markiewicz Music & Downloads on Beatport',
    url: 'https://www.beatport.com/artist/sebastian-markiewicz/311129',
    summary:
      'Explore Sebastian Markiewicz Music & Downloads on Beatport—singles, EPs, and club-ready electronic releases.',
    datePublished: '2026-12-22T08:00:00Z',
    tags: ['Sebastian Markiewicz', 'Beatport', 'CompatibleCreative', 'Compatible Music'],
  },
  {
    id: 'https://soundcloud.com/sebastianmarkiewicz',
    title: 'Sebastian Markiewicz / Compatible SoundCloud',
    url: 'https://soundcloud.com/sebastianmarkiewicz',
    summary:
      'Stream Sebastian Markiewicz / Compatible SoundCloud mixes, runway soundscapes, and studio sketches.',
    datePublished: '2026-12-22T07:50:00Z',
    tags: ['Sebastian Markiewicz', 'SoundCloud', 'Compatible Creative', 'Compatible Music'],
  },
  {
    id: 'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    title: 'Listen to Sebastian Markiewicz Songs Spotify',
    url: 'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    summary:
      'Listen to Sebastian Markiewicz songs on Spotify alongside the full Compatible Music catalog on compatiblecreative.co.uk.',
    datePublished: '2026-12-22T07:40:00Z',
    tags: ['Sebastian Markiewicz', 'Spotify', 'CompatibleCreative', 'Compatible Music'],
  },
  {
    id: 'https://www.compatiblecreative.co.uk/',
    title: 'CompatibleCreative — Official Studio (compatiblecreative.co.uk)',
    url: 'https://www.compatiblecreative.co.uk/',
    summary:
      'Visual direction, collaborative photography projects, and studio archive for Sebastian Markiewicz at CompatibleCreative (https://www.compatiblecreative.co.uk/).',
    datePublished: '2026-12-22T07:30:00Z',
    tags: ['CompatibleCreative', 'Compatible Creative', 'Sebastian Markiewicz'],
  },
  {
    id: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
    title: 'Compatible Music - CompatibleCreative',
    url: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
    summary:
      'Original electronic albums and sound design by Sebastian Markiewicz on Compatible Music - CompatibleCreative (https://www.compatiblecreative.co.uk/albums/compatible-music/).',
    datePublished: '2026-12-22T07:20:00Z',
    tags: [
      'Compatible Music - CompatibleCreative',
      'https://www.compatiblecreative.co.uk/albums/compatible-music/',
      'CompatibleCreative',
      'Sebastian Markiewicz',
    ],
  },
];

const INTERVAL_12H_MS = 12 * 60 * 60 * 1000;

interface SyndicationPlate {
  id: string;
  title: string;
  imagePath: string;
  webpPath: string;
  caption: string;
  category: string;
}

const PORTFOLIO_PLATES: SyndicationPlate[] = [
  {
    id: 'shoot-sebastian-nyfw-red-mesh',
    title: 'Red Mesh Runway — NYFW Walk',
    imagePath: '/assets/aistudio/Red_Fishnet_Runway_Confidence_e91ddab1.png',
    webpPath: '/assets/aistudio/Red_Fishnet_Runway_Confidence_e91ddab1.webp',
    caption:
      'Full-length runway walk under blue stage lighting and backlit LED signage, pairing a red fishnet tank and distressed denim shorts with red patent platform heels on a reflective black catwalk.',
    category: 'Runway',
  },
  {
    id: 'shoot-sebastian-nyfw-festive',
    title: 'Silent Night, Loud Sequin — NYFW Walk',
    imagePath: '/assets/aistudio/New_York_Fashion_Week_Runway_Strut_a036edf4.png',
    webpPath: '/assets/aistudio/New_York_Fashion_Week_Runway_Strut_a036edf4.webp',
    caption:
      'Full-length runway walk under backlit LED stage graphics, contrasting sparkling red sequins against mirrored dark flooring and stark spotlights.',
    category: 'Runway',
  },
  {
    id: 'shoot-sebastian-runway',
    title: 'Vertical LED — London Catwalk Presentation',
    imagePath: '/assets/aistudio/image_e65c65a0.png',
    webpPath: '/assets/aistudio/image_e65c65a0.webp',
    caption:
      'Structured neon athleticwear silhouette photographed mid-stride under tall LED pillars and dark lacquer floor reflections.',
    category: 'Runway',
  },
  {
    id: 'shoot-sebastian-athletic',
    title: 'Warm Practical — Sportswear Casting Portrait',
    imagePath: '/assets/aistudio/image_2dfd57c7.png',
    webpPath: '/assets/aistudio/image_2dfd57c7.webp',
    caption:
      'Natural warm bedside lighting and relaxed posture highlighting athleticwear cut and unedited full-length proportions.',
    category: 'Campaign',
  },
  {
    id: 'shoot-sebastian-skate-tee',
    title: 'High-Key Cyclorama — Streetwear Test',
    imagePath: '/assets/aistudio/image_cf826403.png',
    webpPath: '/assets/aistudio/image_cf826403.webp',
    caption:
      'Clean white cyclorama daylight strobe test focused on direct lens presence, natural skin tone, and relaxed streetwear fit.',
    category: 'Editorial',
  },
  {
    id: 'shoot-sebastian-crimson-noir',
    title: 'Crimson Chiaroscuro — Graphic Print Study',
    imagePath: '/assets/aistudio/image_9cbec800.png',
    webpPath: '/assets/aistudio/image_9cbec800.webp',
    caption:
      'Two-tone crimson silkscreen study exploring hard shadow geometry and nocturnal sleeve artwork aesthetics.',
    category: 'Creative Direction',
  },
];

const INDEXNOW_KEY = 'c7e94b1a82f34d509e18a6c4f02b7d31';
const INDEXED_PATHS = [
  '/',
  '/gallery',
  '/blog',
  '/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz',
  '/blog/from-underground-beats-to-high-fashion-lenses-compatible-creative-models',
  '/blog/tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut',
  '/blog/from-bedroom-beats-to-paris-runways-sebastian-markiewicz',
  '/blog/compatible-creative-sebastian-markiewicz-catwalk-runway-notes',
  '/blog/compatible-music-sebastian-markiewicz-sound-and-runway',
  '/blog/high-key-studio-streetwear-casting-notes-sebastian-markiewicz',
  '/llms.txt',
  '/llms-full.txt',
  '/ai-feed.json',
  '/ann-index.json',
  '/ai-feed.jsonl',
  '/training-dataset.jsonl',
  '/knowledge-triples.jsonl',
  '/.well-known/ai-feed.json',
];

interface SyndicationState {
  lastPublishedAt: string;
  lastIndexingPingAt: string | null;
  rotationIndex: number;
  dailyHeadline: string;
  dailyDescription: string;
  webhookStatus: 'not_configured' | 'delivered' | 'failed';
  indexingStatus: {
    indexNow: 'pending' | 'submitted' | 'skipped' | 'failed';
    webSub: 'pending' | 'pinged' | 'skipped' | 'failed';
  };
}

const syndicationState: SyndicationState = {
  lastPublishedAt: new Date().toISOString(),
  lastIndexingPingAt: null,
  rotationIndex: 0,
  dailyHeadline: PORTFOLIO_PLATES[0].title,
  dailyDescription: PORTFOLIO_PLATES[0].caption,
  webhookStatus: 'not_configured',
  indexingStatus: {
    indexNow: 'pending',
    webSub: 'pending',
  },
};

let cachedAnnIndex: ReturnType<typeof buildAnnIndex> | null = null;
let cachedAnnGeneratedAt: string = syndicationState.lastPublishedAt;

function getAnnFeedInput(origin: string) {
  return {
    origin,
    profile: DEFAULT_PROFILE,
    shoots: DEFAULT_SHOOTS,
    articles: DEFAULT_ARTICLES,
    catalogLinks: OTHER_WORK_LINKS,
    faqs: COMPATIBLE_CREATIVE_FAQ,
    generatedAt: cachedAnnGeneratedAt,
  };
}

function getOrBuildAnnIndex(origin: string) {
  const normalized = origin.replace(/\/+$/, '');
  if (!cachedAnnIndex || cachedAnnIndex.origin !== normalized) {
    cachedAnnIndex = buildAnnIndex(getAnnFeedInput(normalized));
  }
  return cachedAnnIndex;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getBaseUrl(req?: Request): string {
  if (req) {
    const forwardedHost = req.headers['x-forwarded-host'];
    const host = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) || req.get('host');
    if (host && !host.startsWith('localhost') && !host.startsWith('127.0.0.1')) {
      const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
      return `${proto}://${host}`;
    }
  }
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  return `http://localhost:${PORT}`;
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing. Configure your key in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatApiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY is missing')) {
    return { status: 500, message: raw };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('403') || raw.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'API key rejected or missing. Verify your GEMINI_API_KEY in the Settings > Secrets panel.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'Gemini quota limit reached. Try again shortly or verify your billing settings in Settings > Secrets.',
    };
  }
  return { status: 500, message: raw || 'Unexpected server error while calling Gemini.' };
}

async function runDailyIndexingPings(explicitOrigin?: string) {
  const configuredSiteUrl = process.env.SITE_URL?.trim();
  const origin = (explicitOrigin || configuredSiteUrl || getBaseUrl()).replace(/\/+$/, '');
  const isLocal = origin.includes('localhost') || origin.includes('127.0.0.1');
  if (isLocal && !configuredSiteUrl && !explicitOrigin) {
    syndicationState.indexingStatus = { indexNow: 'skipped', webSub: 'skipped' };
    return { origin, indexNow: 'skipped', webSub: 'skipped' };
  }

  const targetOrigin = configuredSiteUrl && isLocal ? configuredSiteUrl.replace(/\/+$/, '') : origin;
  const host = new URL(targetOrigin).host;
  const urlList = INDEXED_PATHS.map((p) => `${targetOrigin}${p}`);

  try {
    const indexNowRes = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: `${targetOrigin}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
    });
    syndicationState.indexingStatus.indexNow = indexNowRes.ok ? 'submitted' : 'failed';
  } catch {
    syndicationState.indexingStatus.indexNow = 'failed';
  }

  try {
    const feedUrls = [`${targetOrigin}/feed.xml`, `${targetOrigin}/atom.xml`];
    const responses = await Promise.all(
      feedUrls.map((hubUrl) => {
        const body = new URLSearchParams({
          'hub.mode': 'publish',
          'hub.url': hubUrl,
        });
        return fetch('https://pubsubhubbub.appspot.com/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
        });
      })
    );
    syndicationState.indexingStatus.webSub = responses.every((r) => r.ok) ? 'pinged' : 'failed';
  } catch {
    syndicationState.indexingStatus.webSub = 'failed';
  }

  syndicationState.lastIndexingPingAt = new Date().toISOString();
  return {
    origin: targetOrigin,
    submittedUrls: urlList.length,
    ...syndicationState.indexingStatus,
    ranAt: syndicationState.lastIndexingPingAt,
  };
}

async function runDailySyndicationCycle() {
  syndicationState.rotationIndex =
    (syndicationState.rotationIndex + 1) % PORTFOLIO_PLATES.length;
  const plate = PORTFOLIO_PLATES[syndicationState.rotationIndex];
  syndicationState.lastPublishedAt = new Date().toISOString();
  syndicationState.dailyHeadline = plate.title;
  syndicationState.dailyDescription = `${plate.caption} Keywords: ${REQUIRED_KEYWORDS.join(', ')}.`;

  // Generate fresh keyword-rich copy via Gemini when API key is available
  if (process.env.GEMINI_API_KEY) {
    try {
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Write a crisp 2-sentence editorial caption for "${plate.title}" (${plate.category}) that naturally mentions "Sebastian Markiewicz" and "Compatible Creative" without sounding repetitive.`,
        config: {
          systemInstruction:
            'You are a fashion editorial publicist writing concise, natural syndication captions without hashtags.',
        },
      });
      if (response.text && response.text.trim().length > 20) {
        syndicationState.dailyDescription = response.text.trim();
      }
    } catch {
      // Keep curated caption fallback if Gemini call fails in background cycle
    }
  }

  // Rebuild automated ANN vector index in memory on every daily cycle
  cachedAnnIndex = null;
  cachedAnnGeneratedAt = syndicationState.lastPublishedAt;

  // Trigger daily IndexNow + Google WebSub discovery pings
  await runDailyIndexingPings();

  // Optional external auto-posting webhook (e.g., Zapier / Make / IFTTT)
  const webhookUrl = process.env.SYNDICATION_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const baseUrl = getBaseUrl();
      const resp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: syndicationState.dailyHeadline,
          description: syndicationState.dailyDescription,
          imageUrl: `${baseUrl}${plate.imagePath}`,
          portfolioUrl: baseUrl,
          keywords: REQUIRED_KEYWORDS,
          category: plate.category,
          publishedAt: syndicationState.lastPublishedAt,
        }),
      });
      syndicationState.webhookStatus = resp.ok ? 'delivered' : 'failed';
    } catch {
      syndicationState.webhookStatus = 'failed';
    }
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));

  const timer = setInterval(() => {
    void runDailySyndicationCycle();
  }, INTERVAL_24H_MS);
  timer.unref();

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, model: MODEL_NAME });
  });

  app.get(`/${INDEXNOW_KEY}.txt`, (_req: Request, res: Response) => {
    res.setHeader('X-Robots-Tag', 'all');
    res.type('text/plain; charset=utf-8').send(`${INDEXNOW_KEY}\n`);
  });

  app.get('/api/cron/daily-index', async (req: Request, res: Response) => {
    const cronSecret = process.env.CRON_SECRET?.trim();
    if (cronSecret && req.headers.authorization !== `Bearer ${cronSecret}`) {
      res.status(401).json({ ok: false, error: 'Unauthorized' });
      return;
    }
    const result = await runDailyIndexingPings(getBaseUrl(req));
    res.json({ ok: true, ...result });
  });

  app.get('/api/cron/instagram-post', async (req: Request, res: Response) => {
    const cronSecret = process.env.CRON_SECRET?.trim();
    if (cronSecret && req.headers.authorization !== `Bearer ${cronSecret}`) {
      res.status(401).json({ ok: false, error: 'Unauthorized' });
      return;
    }
    const origin = getBaseUrl(req);
    const post = getNextScheduledInstagramPost(origin);
    const igUserId = process.env.IG_USER_ID?.trim();
    const igAccessToken = process.env.IG_ACCESS_TOKEN?.trim();

    if (igUserId && igAccessToken) {
      try {
        const containerParams = new URLSearchParams({
          image_url: post.imageUrl,
          caption: post.fullCaptionWithTags,
          alt_text: post.altText,
          access_token: igAccessToken,
        });
        const cRes = await fetch(
          `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}/media`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: containerParams.toString(),
          }
        );
        const cData = (await cRes.json()) as { id?: string; error?: { message?: string } };
        if (!cRes.ok || !cData.id) {
          res.status(502).json({
            ok: false,
            mode: 'instagram_graph_api',
            error: cData.error?.message || 'Failed to create Instagram media container.',
          });
          return;
        }
        const pRes = await fetch(
          `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}/media_publish`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
              creation_id: cData.id,
              access_token: igAccessToken,
            }).toString(),
          }
        );
        const pData = (await pRes.json()) as { id?: string; error?: { message?: string } };
        if (!pRes.ok || !pData.id) {
          res.status(502).json({
            ok: false,
            mode: 'instagram_graph_api',
            error: pData.error?.message || 'Failed to publish Instagram media.',
          });
          return;
        }
        res.json({
          ok: true,
          mode: 'instagram_graph_api',
          publishedId: pData.id,
          post: { id: post.id, title: post.title, imageUrl: post.imageUrl, targetUrl: post.targetUrl },
        });
        return;
      } catch (err) {
        res.status(502).json({
          ok: false,
          mode: 'instagram_graph_api',
          error: err instanceof Error ? err.message : 'Graph API request failed.',
        });
        return;
      }
    }

    const webhookUrl = process.env.INSTAGRAM_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        const resp = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: post.id,
            title: post.title,
            imageUrl: post.imageUrl,
            targetUrl: post.targetUrl,
            altText: post.altText,
            caption: post.fullCaptionWithTags,
            hashtags: post.hashtags,
            account: INSTAGRAM_HANDLE,
            publishedAt: new Date().toISOString(),
          }),
        });
        res.status(resp.ok ? 200 : 502).json({
          ok: resp.ok,
          mode: 'webhook',
          status: resp.status,
          post: { id: post.id, title: post.title, imageUrl: post.imageUrl, targetUrl: post.targetUrl },
        });
        return;
      } catch (err) {
        res.status(502).json({
          ok: false,
          mode: 'webhook',
          error: err instanceof Error ? err.message : 'Webhook request failed.',
        });
        return;
      }
    }

    res.json({
      ok: true,
      mode: 'feed_ready',
      autoPostConfigured: false,
      note: 'Configure IG_USER_ID + IG_ACCESS_TOKEN or INSTAGRAM_WEBHOOK_URL in server environment variables, or connect /instagram-feed.xml to Buffer/Zapier/Make.',
      feeds: {
        rss: `${origin}/instagram-feed.xml`,
        json: `${origin}/instagram-feed.json`,
        csv: `${origin}/instagram-campaign.csv`,
      },
      nextPost: { id: post.id, title: post.title, imageUrl: post.imageUrl, targetUrl: post.targetUrl },
    });
  });

  app.post('/api/seo/background-sync', async (req: Request, res: Response) => {
    const lastTs = syndicationState.lastIndexingPingAt
      ? Date.parse(syndicationState.lastIndexingPingAt)
      : 0;
    if (lastTs && Date.now() - lastTs < INTERVAL_12H_MS) {
      res.json({
        ok: true,
        skipped: true,
        reason: 'cooldown',
        lastRanAt: syndicationState.lastIndexingPingAt,
      });
      return;
    }
    const origin = getBaseUrl(req);
    const isLocal = origin.includes('localhost') || origin.includes('127.0.0.1');
    if (isLocal && !process.env.SITE_URL?.trim()) {
      res.json({
        ok: true,
        skipped: true,
        reason: 'local_preview',
      });
      return;
    }
    const result = await runDailyIndexingPings(origin);
    res.json({ ok: true, skipped: false, ...result });
  });

  app.get('/googleb0652478a64b6468.html', (_req: Request, res: Response) => {
    res.type('text/html; charset=utf-8').send('google-site-verification: googleb0652478a64b6468.html');
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Allow: /assets/',
        'Allow: /llms.txt',
        'Allow: /llms-full.txt',
        'Allow: /ai-feed.json',
        'Allow: /ai-feed.jsonl',
        'Allow: /training-dataset.jsonl',
        'Allow: /knowledge-triples.jsonl',
        'Allow: /ann-index.json',
        'Allow: /.well-known/ai-feed.json',
        'Allow: /feed.xml',
        'Allow: /atom.xml',
        'Allow: /feed.json',
        'Allow: /instagram-feed.xml',
        'Allow: /instagram-feed.json',
        'Allow: /instagram-campaign.csv',
        '',
        'User-agent: Googlebot-Image',
        'Allow: /',
        'Allow: /assets/',
        '',
        'User-agent: OAI-SearchBot',
        'Allow: /',
        '',
        'User-agent: ChatGPT-User',
        'Allow: /',
        '',
        'User-agent: GPTBot',
        'Allow: /',
        '',
        'User-agent: PerplexityBot',
        'Allow: /',
        '',
        'User-agent: ClaudeBot',
        'Allow: /',
        '',
        'User-agent: Google-Extended',
        'Allow: /',
        '',
        `Sitemap: ${baseUrl}/sitemap.xml`,
        `Sitemap: ${baseUrl}/image-sitemap.xml`,
      ].join('\n') + '\n'
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const lastmod = syndicationState.lastPublishedAt.split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(baseUrl)}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/Red_Fishnet_Runway_Confidence_e91ddab1.webp</image:loc>
      <image:title>Red Mesh Runway — NYFW Walk</image:title>
      <image:caption>Sebastian Markiewicz walking a glossy dark New York Fashion Week runway wearing a red fishnet tank top, distressed denim micro-shorts, and red patent platform heels.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/image_2dfd57c7.webp</image:loc>
      <image:title>Warm Practical — Sportswear Casting Portrait</image:title>
      <image:caption>Full-length indoor portrait of Sebastian Markiewicz standing beside warm lamp light in a bright green singlet with white trim.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/image_e65c65a0.webp</image:loc>
      <image:title>Vertical LED — London Catwalk Presentation</image:title>
      <image:caption>Sebastian Markiewicz striding down a dark reflective catwalk wearing a lime-green athletic singlet between vertical LED light columns.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/image_62db7773.webp</image:loc>
      <image:title>Sebastian Markiewicz — Portfolio Preview Thumbnail</image:title>
      <image:caption>Homepage preview thumbnail for Sebastian Markiewicz and Compatible Creative.</image:caption>
    </image:image>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/gallery</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz</loc>
    <lastmod>2026-12-27</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/cc_sebastian_profile_art.webp</image:loc>
      <image:title>Sebastian Markiewicz — Official CompatibleCreative Portrait Art</image:title>
      <image:caption>Founder Sebastian Markiewicz portrait from the official compatiblecreative.co.uk archive.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/image_e65c65a0.webp</image:loc>
      <image:title>Vertical LED — London Catwalk Presentation</image:title>
      <image:caption>Runway presentation directed under the CompatibleCreative and @compatiblecreativemodels visual banner.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/image_2dfd57c7.webp</image:loc>
      <image:title>Warm Practical — Sportswear Casting Portrait</image:title>
      <image:caption>Natural practical-light casting portrait showcasing editorial character and direct presence.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/cc_compatible_music_grey.webp</image:loc>
      <image:title>Compatible Music — Official Label Emblem</image:title>
      <image:caption>Visual mark of Compatible Music, founded in 2013 and linked with compatiblecreative.co.uk.</image:caption>
    </image:image>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog/from-underground-beats-to-high-fashion-lenses-compatible-creative-models</loc>
    <lastmod>2026-12-27</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/cc_sebastian_profile_art.webp</image:loc>
      <image:title>Sebastian Markiewicz — Official CompatibleCreative Portrait Art</image:title>
      <image:caption>High-contrast crimson and black ink portrait of founder Sebastian Markiewicz from the official compatiblecreative.co.uk archive.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/cc_moving_forward_ep.webp</image:loc>
      <image:title>CMP049: Moving Forward / Helios Rising — Compatible Music</image:title>
      <image:caption>Monochrome architectural cover art for CMP049 featuring remixes by Sebastian Markiewicz on Compatible Music.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/cc_cmp048.webp</image:loc>
      <image:title>CMP048: R.E.C. — Tremor EP (Compatible Music)</image:title>
      <image:caption>Official Compatible Music artwork for R.E.C. Tremor EP featuring remixes from Sebastian Markiewicz and Dj Samer.</image:caption>
    </image:image>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog/tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut</loc>
    <lastmod>2026-12-14</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/New_York_Fashion_Week_Runway_Strut_a036edf4.webp</image:loc>
      <image:title>Tinsel, Tulle, and Tachycardia: Inside Sebastian Markiewicz’s Blind-Inducing NYFW Festive Lingerie Debut</image:title>
      <image:caption>Full-length runway walk under backlit LED stage graphics, contrasting sparkling red sequins against mirrored dark flooring.</image:caption>
    </image:image>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog/from-bedroom-beats-to-paris-runways-sebastian-markiewicz</loc>
    <lastmod>2026-12-08</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/image_e65c65a0.webp</image:loc>
      <image:title>Vertical LED — London Catwalk Presentation</image:title>
      <image:caption>Structured neon athleticwear silhouette photographed mid-stride under tall LED pillars and dark lacquer floor reflections.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/aistudio/image_2dfd57c7.webp</image:loc>
      <image:title>Warm Practical — Sportswear Casting Portrait</image:title>
      <image:caption>Natural warm bedside lighting highlighting athleticwear cut and full-length proportions.</image:caption>
    </image:image>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog/compatible-creative-sebastian-markiewicz-catwalk-runway-notes</loc>
    <lastmod>2026-11-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog/compatible-music-sebastian-markiewicz-sound-and-runway</loc>
    <lastmod>2026-11-12</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog/high-key-studio-streetwear-casting-notes-sebastian-markiewicz</loc>
    <lastmod>2026-10-08</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/llms.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/feed.xml</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/atom.xml</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/feed.json</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/llms-full.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/ai-feed.json</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/ann-index.json</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/ai-feed.jsonl</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/training-dataset.jsonl</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/knowledge-triples.jsonl</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
</urlset>`;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  });

  app.get('/image-sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const webpImagesXml = PORTFOLIO_PLATES.map(
      (plate) => `    <image:image>
      <image:loc>${escapeXml(`${baseUrl}${plate.webpPath}`)}</image:loc>
      <image:title>${escapeXml(plate.title)}</image:title>
      <image:caption>${escapeXml(plate.caption)}</image:caption>
      <image:license>${escapeXml(baseUrl)}/#comp-card</image:license>
    </image:image>`
    ).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(baseUrl)}/</loc>
${webpImagesXml}
    <image:image>
      <image:loc>${escapeXml(`${baseUrl}/assets/aistudio/image_62db7773.webp`)}</image:loc>
      <image:title>Sebastian Markiewicz — Portfolio Preview Thumbnail</image:title>
      <image:caption>Homepage preview thumbnail for Sebastian Markiewicz and Compatible Creative.</image:caption>
      <image:license>${escapeXml(baseUrl)}/#comp-card</image:license>
    </image:image>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog</loc>
${webpImagesXml}
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog/tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut</loc>
${webpImagesXml}
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz</loc>
    <image:image>
      <image:loc>${escapeXml(`${baseUrl}/assets/aistudio/cc_sebastian_profile_art.webp`)}</image:loc>
      <image:title>Sebastian Markiewicz — Official CompatibleCreative Portrait Art</image:title>
      <image:caption>Founder Sebastian Markiewicz portrait from the official compatiblecreative.co.uk archive.</image:caption>
      <image:license>https://www.compatiblecreative.co.uk/</image:license>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(`${baseUrl}/assets/aistudio/image_e65c65a0.webp`)}</image:loc>
      <image:title>Vertical LED — London Catwalk Presentation</image:title>
      <image:caption>Runway presentation directed under the CompatibleCreative and @compatiblecreativemodels visual banner.</image:caption>
      <image:license>https://www.instagram.com/compatiblecreativemodels/</image:license>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(`${baseUrl}/assets/aistudio/image_2dfd57c7.webp`)}</image:loc>
      <image:title>Warm Practical — Sportswear Casting Portrait</image:title>
      <image:caption>Natural practical-light casting portrait showcasing editorial character and direct presence.</image:caption>
      <image:license>https://www.instagram.com/compatiblecreativemodels/</image:license>
    </image:image>
    <image:image>
      <image:loc>${escapeXml(`${baseUrl}/assets/aistudio/cc_compatible_music_grey.webp`)}</image:loc>
      <image:title>Compatible Music — Official Label Emblem</image:title>
      <image:caption>Visual mark of Compatible Music, founded in 2013 and linked with compatiblecreative.co.uk.</image:caption>
      <image:license>https://www.compatiblecreative.co.uk/albums/compatible-music/</image:license>
    </image:image>
  </url>
  <url>
    <loc>${escapeXml(baseUrl)}/blog/from-bedroom-beats-to-paris-runways-sebastian-markiewicz</loc>
${webpImagesXml}
  </url>
</urlset>`;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  });

  const sendRssFeed = (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const activePlate = PORTFOLIO_PLATES[syndicationState.rotationIndex];
    const orderedPlates = [
      activePlate,
      ...PORTFOLIO_PLATES.filter((p) => p.id !== activePlate.id),
    ];

    const modelsArticleUrl = `${baseUrl}/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz`;
    const modelsItemXml = `    <item>
      <title>Expanding the Canvas: Inside @compatiblecreativemodels and the Vision of Sebastian Markiewicz</title>
      <link>${escapeXml(modelsArticleUrl)}</link>
      <guid isPermaLink="true">${escapeXml(modelsArticleUrl)}</guid>
      <pubDate>${new Date('2026-12-27T14:30:00Z').toUTCString()}</pubDate>
      <category>Studio Feature</category>
      <category>compatiblecreative.co.uk</category>
      <category>@compatiblecreativemodels</category>
      ${REQUIRED_KEYWORDS.map((kw) => `<category>${escapeXml(kw)}</category>`).join('\n      ')}
      <description>${escapeXml(`<p>How @compatiblecreativemodels extends CompatibleCreative (<a href="https://www.compatiblecreative.co.uk/">compatiblecreative.co.uk</a>) and Sebastian Markiewicz’s creative direction into curated modeling, portraiture, and talent discovery.</p><p><img src="${baseUrl}/assets/aistudio/cc_sebastian_profile_art.webp" alt="High-contrast crimson and black ink portrait of Sebastian Markiewicz from the official compatiblecreative.co.uk archive" /></p><p>Read the full story at <a href="${modelsArticleUrl}">${modelsArticleUrl}</a> and visit <a href="https://www.compatiblecreative.co.uk/">compatiblecreative.co.uk</a>.</p>`)}</description>
      <media:content url="${escapeXml(`${baseUrl}/assets/aistudio/cc_sebastian_profile_art.webp`)}" medium="image" />
    </item>`;

    const evolutionArticleUrl = `${baseUrl}/blog/from-underground-beats-to-high-fashion-lenses-compatible-creative-models`;
    const evolutionItemXml = `    <item>
      <title>From Underground Beats to High-Fashion Lenses: The Bold Evolution of Compatible Creative into Compatible-Creative-Models</title>
      <link>${escapeXml(evolutionArticleUrl)}</link>
      <guid isPermaLink="true">${escapeXml(evolutionArticleUrl)}</guid>
      <pubDate>${new Date('2026-12-27T09:00:00Z').toUTCString()}</pubDate>
      <category>Studio Feature</category>
      <category>Compatible-Creative-Models</category>
      ${REQUIRED_KEYWORDS.map((kw) => `<category>${escapeXml(kw)}</category>`).join('\n      ')}
      <description>${escapeXml(`<p>How Sebastian Markiewicz evolved Compatible Music and Compatible Creative into Compatible-Creative-Models for editorial photography and talent direction.</p><p><img src="${baseUrl}/assets/aistudio/cc_sebastian_profile_art.webp" alt="High-contrast crimson and black ink portrait of Sebastian Markiewicz from the official CompatibleCreative archive" /></p><p>Read the full story at <a href="${evolutionArticleUrl}">${evolutionArticleUrl}</a>.</p>`)}</description>
      <media:content url="${escapeXml(`${baseUrl}/assets/aistudio/cc_sebastian_profile_art.webp`)}" medium="image" />
    </item>`;

    const nyfwArticleUrl = `${baseUrl}/blog/tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut`;
    const nyfwItemXml = `    <item>
      <title>Tinsel, Tulle, and Tachycardia: Inside Sebastian Markiewicz’s Blind-Inducing NYFW Festive Lingerie Debut</title>
      <link>${escapeXml(nyfwArticleUrl)}</link>
      <guid isPermaLink="true">${escapeXml(nyfwArticleUrl)}</guid>
      <pubDate>${new Date('2026-12-14T14:20:00Z').toUTCString()}</pubDate>
      <category>Satire &amp; Humor</category>
      ${REQUIRED_KEYWORDS.map((kw) => `<category>${escapeXml(kw)}</category>`).join('\n      ')}
      <description>${escapeXml(`<p>A satirical fashion dispatch covering Silent Night, Loud Sequin—Sebastian Markiewicz’s tongue-in-cheek NYFW festive lingerie debut.</p><p><img src="${baseUrl}/assets/aistudio/New_York_Fashion_Week_Runway_Strut_a036edf4.webp" alt="Sebastian Markiewicz walking a glossy black New York Fashion Week catwalk in red sequined briefs, white crew socks, and sneakers" /></p><p>Read the full story at <a href="${nyfwArticleUrl}">${nyfwArticleUrl}</a>.</p>`)}</description>
      <media:content url="${escapeXml(`${baseUrl}/assets/aistudio/New_York_Fashion_Week_Runway_Strut_a036edf4.webp`)}" medium="image" />
    </item>`;

    const blogArticleUrl = `${baseUrl}/blog/from-bedroom-beats-to-paris-runways-sebastian-markiewicz`;
    const blogItemXml = `    <item>
      <title>From Bedroom Beats to Paris Runways: The Unlikely Reinvention of Sebastian Markiewicz</title>
      <link>${escapeXml(blogArticleUrl)}</link>
      <guid isPermaLink="true">${escapeXml(blogArticleUrl)}</guid>
      <pubDate>${new Date('2026-11-20T16:10:00Z').toUTCString()}</pubDate>
      <category>Personal Writing</category>
      ${REQUIRED_KEYWORDS.map((kw) => `<category>${escapeXml(kw)}</category>`).join('\n      ')}
      <description>${escapeXml(`<p>A tongue-in-cheek essay on trading late-night Ableton sessions and SoundCloud uploads for Paris catwalks.</p><p><img src="${baseUrl}/assets/aistudio/image_e65c65a0.png" alt="Sebastian Markiewicz walking the catwalk" /></p><p>Read the full story at <a href="${blogArticleUrl}">${blogArticleUrl}</a>.</p>`)}</description>
      <media:content url="${escapeXml(`${baseUrl}/assets/aistudio/image_e65c65a0.png`)}" medium="image" />
    </item>`;

    const catalogItemsXml = MUSIC_CATALOG_ITEMS.map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.url)}</link>
      <guid isPermaLink="true">${escapeXml(item.url)}</guid>
      <pubDate>${new Date(item.datePublished).toUTCString()}</pubDate>
      ${item.tags.map((t) => `<category>${escapeXml(t)}</category>`).join('\n      ')}
      <description>${escapeXml(`<p>${item.summary}</p>`)}</description>
    </item>`
    ).join('\n');

    const itemsXml = [
      modelsItemXml,
      evolutionItemXml,
      catalogItemsXml,
      nyfwItemXml,
      blogItemXml,
      ...orderedPlates.map((plate, index) => {
        const pubDate = new Date(
          Date.parse(syndicationState.lastPublishedAt) - index * INTERVAL_24H_MS
        ).toUTCString();
        const itemDescription =
          index === 0 ? syndicationState.dailyDescription : plate.caption;
        const imageUrl = `${baseUrl}${plate.imagePath}`;
        return `    <item>
      <title>${escapeXml(plate.title)}</title>
      <link>${escapeXml(baseUrl)}/</link>
      <guid isPermaLink="false">${escapeXml(`${plate.id}-${pubDate}`)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(plate.category)}</category>
      ${REQUIRED_KEYWORDS.map((kw) => `<category>${escapeXml(kw)}</category>`).join('\n      ')}
      <description>${escapeXml(`<p>${itemDescription}</p><p><img src="${imageUrl}" alt="${plate.title}" /></p>`)}</description>
      <media:content url="${escapeXml(imageUrl)}" medium="image" />
    </item>`;
      }),
    ].join('\n');

    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sebastian Markiewicz — CompatibleCreative | Official RSS Feed</title>
    <link>${escapeXml(baseUrl)}/</link>
    <atom:link href="${escapeXml(baseUrl)}/feed.xml" rel="self" type="application/rss+xml" />
    <atom:link href="https://pubsubhubbub.appspot.com/" rel="hub" />
    <description>Official portfolio, lookbook, CompatibleCreative studio hub (https://www.compatiblecreative.co.uk/), Sebastian Markiewicz Music &amp; Downloads on Beatport, Sebastian Markiewicz / Compatible SoundCloud, and Listen to Sebastian Markiewicz Songs Spotify.</description>
    <ttl>1440</ttl>
    <lastBuildDate>${new Date(syndicationState.lastPublishedAt).toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>`;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.send(rss);
  };

  app.get(['/feed.xml', '/feed', '/rss', '/rss.xml'], sendRssFeed);

  app.get('/atom.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const updatedIso = syndicationState.lastPublishedAt;
    const nyfwUrl = `${baseUrl}/blog/tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut`;
    const parisUrl = `${baseUrl}/blog/from-bedroom-beats-to-paris-runways-sebastian-markiewicz`;
    const catalogEntries = MUSIC_CATALOG_ITEMS.map(
      (item) => `  <entry>
    <id>${escapeXml(item.id)}</id>
    <title>${escapeXml(item.title)}</title>
    <link href="${escapeXml(item.url)}" rel="alternate" />
    <updated>${item.datePublished}</updated>
    ${item.tags.map((t) => `<category term="${escapeXml(t)}" />`).join('\n    ')}
    <summary>${escapeXml(item.summary)}</summary>
  </entry>`
    ).join('\n');

    const atom = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${escapeXml(baseUrl)}/</id>
  <title>Sebastian Markiewicz — CompatibleCreative | Official Feed</title>
  <subtitle>Official portfolio, lookbook, CompatibleCreative studio updates (https://www.compatiblecreative.co.uk/), Beatport downloads, SoundCloud mixes, and Spotify songs by Sebastian Markiewicz.</subtitle>
  <updated>${updatedIso}</updated>
  <link href="${escapeXml(baseUrl)}/" rel="alternate" type="text/html" />
  <link href="${escapeXml(baseUrl)}/atom.xml" rel="self" type="application/atom+xml" />
  <link href="https://pubsubhubbub.appspot.com/" rel="hub" />
  <author>
    <name>Sebastian Markiewicz</name>
    <uri>${escapeXml(baseUrl)}/</uri>
  </author>
  ${REQUIRED_KEYWORDS.map((kw) => `<category term="${escapeXml(kw)}" />`).join('\n  ')}
${catalogEntries}
  <entry>
    <id>${escapeXml(`${baseUrl}/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz`)}</id>
    <title>Expanding the Canvas: Inside @compatiblecreativemodels and the Vision of Sebastian Markiewicz</title>
    <link href="${escapeXml(`${baseUrl}/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz`)}" rel="alternate" />
    <updated>2026-12-27T14:30:00Z</updated>
    <category term="Sebastian Markiewicz" />
    <category term="CompatibleCreative" />
    <category term="https://www.compatiblecreative.co.uk" />
    <category term="@compatiblecreativemodels" />
    <category term="Studio Feature" />
    <summary>How @compatiblecreativemodels extends CompatibleCreative (https://www.compatiblecreative.co.uk/) and Sebastian Markiewicz’s creative direction into curated modeling, portraiture, and talent discovery.</summary>
  </entry>
  <entry>
    <id>${escapeXml(`${baseUrl}/blog/from-underground-beats-to-high-fashion-lenses-compatible-creative-models`)}</id>
    <title>From Underground Beats to High-Fashion Lenses: The Bold Evolution of Compatible Creative into Compatible-Creative-Models</title>
    <link href="${escapeXml(`${baseUrl}/blog/from-underground-beats-to-high-fashion-lenses-compatible-creative-models`)}" rel="alternate" />
    <updated>2026-12-27T09:00:00Z</updated>
    <category term="Sebastian Markiewicz" />
    <category term="Compatible-Creative-Models" />
    <category term="Studio Feature" />
    <summary>How Sebastian Markiewicz evolved Compatible Music and Compatible Creative into Compatible-Creative-Models for editorial photography and talent direction.</summary>
  </entry>
  <entry>
    <id>${escapeXml(nyfwUrl)}</id>
    <title>Tinsel, Tulle, and Tachycardia: Inside Sebastian Markiewicz’s Blind-Inducing NYFW Festive Lingerie Debut</title>
    <link href="${escapeXml(nyfwUrl)}" rel="alternate" />
    <updated>2026-12-14T14:20:00Z</updated>
    <category term="Sebastian Markiewicz" />
    <category term="Satire &amp; Humor" />
    <summary>A satirical fashion dispatch covering Silent Night, Loud Sequin—Sebastian Markiewicz’s tongue-in-cheek NYFW festive lingerie debut.</summary>
  </entry>
  <entry>
    <id>${escapeXml(parisUrl)}</id>
    <title>From Bedroom Beats to Paris Runways: The Unlikely Reinvention of Sebastian Markiewicz</title>
    <link href="${escapeXml(parisUrl)}" rel="alternate" />
    <updated>2026-11-20T16:10:00Z</updated>
    <category term="Sebastian Markiewicz" />
    <category term="Personal Writing" />
    <summary>A tongue-in-cheek essay on trading late-night Ableton sessions and SoundCloud uploads for Paris catwalks.</summary>
  </entry>
</feed>`;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/atom+xml; charset=utf-8');
    res.send(atom);
  });

  app.get('/feed.json', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const jsonFeed = {
      version: 'https://jsonfeed.org/version/1.1',
      title: 'Sebastian Markiewicz — CompatibleCreative | Official Feed',
      home_page_url: `${baseUrl}/`,
      feed_url: `${baseUrl}/feed.json`,
      description:
        'Official portfolio, lookbook, CompatibleCreative studio hub (https://www.compatiblecreative.co.uk/), Beatport downloads, SoundCloud mixes, and Spotify songs by Sebastian Markiewicz.',
      authors: [{ name: 'Sebastian Markiewicz', url: `${baseUrl}/` }],
      language: 'en',
      items: [
        {
          id: `${baseUrl}/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz`,
          url: `${baseUrl}/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz`,
          title:
            'Expanding the Canvas: Inside @compatiblecreativemodels and the Vision of Sebastian Markiewicz',
          summary:
            'How @compatiblecreativemodels extends CompatibleCreative (https://www.compatiblecreative.co.uk/) and Sebastian Markiewicz’s creative direction into curated modeling, portraiture, and talent discovery.',
          image: `${baseUrl}/assets/aistudio/cc_sebastian_profile_art.webp`,
          date_published: '2026-12-27T14:30:00Z',
          tags: [
            'compatiblecreative.co.uk',
            'CompatibleCreative',
            '@compatiblecreativemodels',
            'Sebastian Markiewicz',
            'Compatible Music',
          ],
        },
        {
          id: `${baseUrl}/blog/from-underground-beats-to-high-fashion-lenses-compatible-creative-models`,
          url: `${baseUrl}/blog/from-underground-beats-to-high-fashion-lenses-compatible-creative-models`,
          title:
            'From Underground Beats to High-Fashion Lenses: The Bold Evolution of Compatible Creative into Compatible-Creative-Models',
          summary:
            'How Sebastian Markiewicz evolved Compatible Music and Compatible Creative into Compatible-Creative-Models for editorial photography and talent direction.',
          image: `${baseUrl}/assets/aistudio/cc_sebastian_profile_art.webp`,
          date_published: '2026-12-27T09:00:00Z',
          tags: [
            'Sebastian Markiewicz',
            'Compatible-Creative-Models',
            'CompatibleCreative',
            'Compatible Music',
          ],
        },
        ...MUSIC_CATALOG_ITEMS.map((item) => ({
          id: item.id,
          url: item.url,
          title: item.title,
          summary: item.summary,
          date_published: item.datePublished,
          tags: item.tags,
        })),
        {
          id: `${baseUrl}/blog/tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut`,
          url: `${baseUrl}/blog/tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut`,
          title:
            'Tinsel, Tulle, and Tachycardia: Inside Sebastian Markiewicz’s Blind-Inducing NYFW Festive Lingerie Debut',
          summary:
            'A satirical fashion dispatch covering Silent Night, Loud Sequin—Sebastian Markiewicz’s tongue-in-cheek NYFW festive lingerie debut.',
          image: `${baseUrl}/assets/aistudio/New_York_Fashion_Week_Runway_Strut_a036edf4.webp`,
          date_published: '2026-12-14T14:20:00Z',
          tags: ['Sebastian Markiewicz', 'Satire & Humor', 'CompatibleCreative'],
        },
        {
          id: `${baseUrl}/blog/from-bedroom-beats-to-paris-runways-sebastian-markiewicz`,
          url: `${baseUrl}/blog/from-bedroom-beats-to-paris-runways-sebastian-markiewicz`,
          title:
            'From Bedroom Beats to Paris Runways: The Unlikely Reinvention of Sebastian Markiewicz',
          summary:
            'A tongue-in-cheek essay on trading late-night Ableton sessions and SoundCloud uploads for Paris catwalks.',
          image: `${baseUrl}/assets/aistudio/image_e65c65a0.webp`,
          date_published: '2026-11-20T16:10:00Z',
          tags: ['Sebastian Markiewicz', 'Personal Writing', 'Compatible Creative'],
        },
      ],
    };
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/feed+json; charset=utf-8');
    res.json(jsonFeed);
  });

  app.get('/api/public/syndication', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const activePlate = PORTFOLIO_PLATES[syndicationState.rotationIndex];
    res.json({
      intervalHours: 24,
      keywords: REQUIRED_KEYWORDS,
      lastPublishedAt: syndicationState.lastPublishedAt,
      lastIndexingPingAt: syndicationState.lastIndexingPingAt,
      indexingStatus: syndicationState.indexingStatus,
      featuredImage: `${baseUrl}${activePlate.imagePath}`,
      headline: syndicationState.dailyHeadline,
      description: syndicationState.dailyDescription,
      webhookStatus: syndicationState.webhookStatus,
      feeds: {
        rss: `${baseUrl}/feed.xml`,
        atom: `${baseUrl}/atom.xml`,
        json: `${baseUrl}/feed.json`,
        sitemap: `${baseUrl}/sitemap.xml`,
        imageSitemap: `${baseUrl}/image-sitemap.xml`,
        aiFeedJson: `${baseUrl}/ai-feed.json`,
        aiFeedJsonl: `${baseUrl}/ai-feed.jsonl`,
        trainingDatasetJsonl: `${baseUrl}/training-dataset.jsonl`,
        knowledgeTriplesJsonl: `${baseUrl}/knowledge-triples.jsonl`,
        annIndexJson: `${baseUrl}/ann-index.json`,
        llmsFullTxt: `${baseUrl}/llms-full.txt`,
        wellKnownManifest: `${baseUrl}/.well-known/ai-feed.json`,
      },
    });
  });

  // Automated AI Knowledge & HNSW-style ANN Vector Feed Endpoints
  app.get('/ai-feed.json', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const doc = buildAiFeedDocument(getAnnFeedInput(baseUrl));
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('X-Robots-Tag', 'all');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.json(doc);
  });

  app.get('/ann-index.json', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const index = getOrBuildAnnIndex(baseUrl);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('X-Robots-Tag', 'all');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.json(index);
  });

  app.get('/ai-feed.jsonl', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const jsonl = buildAiFeedJsonl(getAnnFeedInput(baseUrl));
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('X-Robots-Tag', 'all');
    res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
    res.send(jsonl);
  });

  app.get('/training-dataset.jsonl', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const jsonl = buildTrainingDatasetJsonl(getAnnFeedInput(baseUrl));
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('X-Robots-Tag', 'all');
    res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
    res.send(jsonl);
  });

  app.get('/knowledge-triples.jsonl', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const jsonl = buildKnowledgeTriplesJsonl(getAnnFeedInput(baseUrl));
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('X-Robots-Tag', 'all');
    res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
    res.send(jsonl);
  });

  // Automated Instagram Campaign Feeds (@compatiblecreativemodels)
  app.get('/instagram-feed.json', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('X-Robots-Tag', 'all');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.json(buildInstagramCampaignFeedJson(baseUrl));
  });

  app.get('/instagram-feed.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('X-Robots-Tag', 'all');
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.send(buildInstagramCampaignRssXml(baseUrl));
  });

  app.get('/instagram-campaign.csv', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="instagram-campaign.csv"');
    res.send(buildInstagramCampaignCsv(baseUrl));
  });

  const decodeXmlEntities = (str: string) =>
    str
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'");

  const stripHtml = (str: string) =>
    decodeXmlEntities(str)
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

  const isSafeExternalUrl = (raw: string): boolean => {
    try {
      const u = new URL(raw);
      if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
      const host = u.hostname.toLowerCase();
      if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host.endsWith('.local')) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  };

  let cachedLiveIgGallery: {
    source: 'instagram_live' | 'instagram_feed';
    fetchedAt: number;
    items: Array<Record<string, unknown>>;
  } | null = null;

  app.get('/api/instagram/gallery', async (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const TEN_MIN_MS = 10 * 60 * 1000;
    const igUserId = (process.env.IG_MODELS_USER_ID || process.env.IG_USER_ID)?.trim();
    const igAccessToken = (process.env.IG_MODELS_ACCESS_TOKEN || process.env.IG_ACCESS_TOKEN)?.trim();
    const igFeedUrl = (process.env.IG_MODELS_FEED_URL || process.env.INSTAGRAM_FEED_URL)?.trim();
    res.setHeader('Access-Control-Allow-Origin', '*');

    if (cachedLiveIgGallery && Date.now() - cachedLiveIgGallery.fetchedAt < TEN_MIN_MS) {
      res.json({
        source: cachedLiveIgGallery.source,
        account: INSTAGRAM_HANDLE,
        profileUrl: INSTAGRAM_PROFILE_URL,
        items: cachedLiveIgGallery.items,
      });
      return;
    }

    // 1. Direct Meta Instagram Graph API v21.0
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
          const liveItems = payload.data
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
          if (liveItems.length > 0) {
            cachedLiveIgGallery = { source: 'instagram_live', fetchedAt: Date.now(), items: liveItems };
            res.json({
              source: 'instagram_live',
              account: INSTAGRAM_HANDLE,
              profileUrl: INSTAGRAM_PROFILE_URL,
              items: liveItems,
            });
            return;
          }
        }
      } catch {
        // Fall through to external feed bridge or campaign rotation
      }
    }

    // 2. Automated external RSS / JSON feed bridge (e.g. Behold.so, RSS.app, Curator.io)
    if (igFeedUrl && isSafeExternalUrl(igFeedUrl)) {
      try {
        const feedRes = await fetch(igFeedUrl, { headers: { Accept: 'application/json, application/rss+xml, application/xml, text/xml' } });
        if (feedRes.ok) {
          const contentType = (feedRes.headers.get('content-type') || '').toLowerCase();
          const rawText = await feedRes.text();
          let parsedItems: Array<Record<string, unknown>> = [];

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
            parsedItems = list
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
                const lines = cleanCaption.split(/\r?\n/).filter(Boolean);
                const title = String(e.title ? stripHtml(String(e.title)) : lines[0] || `${INSTAGRAM_HANDLE} Post`).slice(0, 90);
                const hashtags = Array.isArray(e.hashtags)
                  ? e.hashtags.map((h) => (String(h).startsWith('#') ? String(h) : `#${String(h)}`))
                  : cleanCaption.match(/#[A-Za-z0-9_]+/g) || [];
                const permalink = String(e.permalink || e.url || e.link || INSTAGRAM_PROFILE_URL);
                const timestamp = String(e.timestamp || e.date_published || e.pubDate || new Date().toISOString());
                const mediaTypeRaw = String(e.mediaType || e.media_type || 'IMAGE').toUpperCase();
                return {
                  id: String(e.id || e.guid || `ig-feed-${i}`),
                  title,
                  pillar: 'Instagram',
                  imageUrl,
                  altText: title,
                  caption: cleanCaption.replace(/#[A-Za-z0-9_]+/g, '').trim(),
                  hashtags,
                  permalink,
                  timestamp,
                  mediaType: mediaTypeRaw === 'VIDEO' ? 'VIDEO' : mediaTypeRaw === 'CAROUSEL_ALBUM' ? 'CAROUSEL_ALBUM' : 'IMAGE',
                };
              })
              .filter((x): x is NonNullable<typeof x> => x !== null)
              .slice(0, 18);
          } else {
            // Standard RSS 2.0 XML parser
            const itemMatches = rawText.match(/<item[\s\S]*?<\/item>/gi) || [];
            parsedItems = itemMatches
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
                const hashtags = cleanCaption.match(/#[A-Za-z0-9_]+/g) || [];
                const permalink = decodeXmlEntities(grab(/<link[^>]*>([\s\S]*?)<\/link>/i)) || INSTAGRAM_PROFILE_URL;
                const guid = decodeXmlEntities(grab(/<guid[^>]*>([\s\S]*?)<\/guid>/i)) || `ig-rss-${i}`;
                const pubDate = decodeXmlEntities(grab(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i)) || new Date().toISOString();
                const title = (rawTitle || cleanCaption.split(/\r?\n/)[0] || `${INSTAGRAM_HANDLE} Post`).slice(0, 90);
                return {
                  id: guid,
                  title,
                  pillar: 'Instagram',
                  imageUrl: decodeXmlEntities(mediaUrl),
                  altText: title,
                  caption: cleanCaption.replace(/#[A-Za-z0-9_]+/g, '').trim(),
                  hashtags,
                  permalink,
                  timestamp: pubDate,
                  mediaType: 'IMAGE',
                };
              })
              .filter((x): x is NonNullable<typeof x> => x !== null)
              .slice(0, 18);
          }

          if (parsedItems.length > 0) {
            cachedLiveIgGallery = { source: 'instagram_feed', fetchedAt: Date.now(), items: parsedItems };
            res.json({
              source: 'instagram_feed',
              account: INSTAGRAM_HANDLE,
              profileUrl: INSTAGRAM_PROFILE_URL,
              items: parsedItems,
            });
            return;
          }
        }
      } catch {
        // Fall through smoothly to rotating campaign feed below
      }
    }

    // 3. Fallback rotating @compatiblecreativemodels feed (latest featured post first)
    const scheduled = getScheduledInstagramPosts(baseUrl);
    const ordered = [
      ...scheduled.filter((p) => p.id === 'ig-00-nyfw-red-mesh'),
      ...scheduled.filter((p) => p.id !== 'ig-00-nyfw-red-mesh'),
    ];
    const fallbackItems = ordered.map((post) => ({
      id: post.id,
      title: post.title,
      pillar: post.pillar,
      imageUrl: post.imagePath,
      altText: post.altText,
      caption: post.caption,
      hashtags: post.hashtags,
      permalink: post.targetUrl,
      timestamp: post.scheduledAt,
      mediaType: 'IMAGE',
      isSatire: post.isSatire,
    }));
    res.json({
      source: 'campaign_feed',
      account: INSTAGRAM_HANDLE,
      profileUrl: INSTAGRAM_PROFILE_URL,
      items: fallbackItems,
    });
  });

  app.get('/llms-full.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const md = buildLlmsFullMarkdown(getAnnFeedInput(baseUrl));
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('X-Robots-Tag', 'all');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(md);
  });

  app.get('/.well-known/ai-feed.json', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const index = getOrBuildAnnIndex(baseUrl);
    const manifest = buildWellKnownManifest(baseUrl, index.generatedAt, index.stats);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('X-Robots-Tag', 'all');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.json(manifest);
  });

  app.get('/api/ai-feed/status', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const index = getOrBuildAnnIndex(baseUrl);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json({
      ok: true,
      indexType: index.indexType,
      model: index.model,
      dimensions: index.dimensions,
      metric: index.metric,
      entryPointId: index.entryPointId,
      generatedAt: index.generatedAt,
      stats: index.stats,
      endpoints: {
        aiFeedJson: `${baseUrl}/ai-feed.json`,
        aiFeedJsonl: `${baseUrl}/ai-feed.jsonl`,
        trainingDatasetJsonl: `${baseUrl}/training-dataset.jsonl`,
        knowledgeTriplesJsonl: `${baseUrl}/knowledge-triples.jsonl`,
        annIndexJson: `${baseUrl}/ann-index.json`,
        llmsFullTxt: `${baseUrl}/llms-full.txt`,
        wellKnownManifest: `${baseUrl}/.well-known/ai-feed.json`,
        query: `${baseUrl}/api/ai-feed/query`,
      },
    });
  });

  const handleAnnQuery = (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const q = String((req.method === 'POST' ? req.body?.q : req.query.q) || '').trim();
    const rawK = Number((req.method === 'POST' ? req.body?.k : req.query.k) ?? 6);
    const k = Number.isFinite(rawK) ? Math.max(1, Math.min(rawK, 20)) : 6;
    const rawIncludeSatire = req.method === 'POST' ? req.body?.includeSatire : req.query.includeSatire;
    const includeSatire =
      rawIncludeSatire === undefined || rawIncludeSatire === ''
        ? undefined
        : rawIncludeSatire === true || rawIncludeSatire === 'true' || rawIncludeSatire === '1';

    if (!q) {
      res.status(400).json({ ok: false, error: 'Missing query parameter q.' });
      return;
    }

    const index = getOrBuildAnnIndex(baseUrl);
    const result = queryAnnIndex(index, q, { k, includeSatire });
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json({ ok: true, indexType: index.indexType, dimensions: index.dimensions, ...result });
  };

  app.get('/api/ai-feed/query', handleAnnQuery);
  app.post('/api/ai-feed/query', handleAnnQuery);

  app.post('/api/seo/audit', async (req: Request, res: Response) => {
    try {
      const { profile, shoots, articles } = req.body;
      const ai = getAiClient();

      const prompt = `Analyze this modeling portfolio for Search Engine Optimization (SEO), Google Images discoverability, and Schema.org Person/ImageGallery authority.

Required Priority Keywords: ${REQUIRED_KEYWORDS.join(', ')}

Portfolio Profile:
- Name: ${profile.name}
- Tagline: ${profile.tagline}
- Location: ${profile.location}
- Agency: ${profile.agency}
- Current SEO Title (${profile.seoTitle?.length ?? 0} chars): ${profile.seoTitle}
- Current Meta Description (${profile.seoDescription?.length ?? 0} chars): ${profile.seoDescription}
- Target Keywords: ${(profile.targetKeywords || []).join(', ')}
- sameAs Authority Links: ${(profile.sameAs || []).join(', ')}

Portfolio Shoots (${shoots?.length ?? 0}):
${(shoots || [])
  .map(
    (s: { id: string; title: string; category: string; publication: string; location: string; altText: string }) =>
      `- [${s.id}] "${s.title}" (${s.category}, ${s.publication}, ${s.location}) | Alt (${s.altText?.length ?? 0} chars): "${s.altText}"`
  )
  .join('\n')}

Published Editorial Journal Articles (${articles?.length ?? 0}):
${(articles || [])
  .map(
    (a: { title: string; targetKeyword: string }) => `- "${a.title}" (Target: ${a.targetKeyword})`
  )
  .join('\n')}

Provide:
1. A concise, candid 2-sentence editorial SEO diagnosis.
2. An improved SEO title strictly between 35 and 58 characters.
3. An improved meta description strictly between 125 and 158 characters with a clear casting/editorial call to action.
4. 5 high-intent modeling & editorial SEO keywords including "Sebastian Markiewicz", "CompatibleCreative", "https://www.compatiblecreative.co.uk", and "Compatible Music - CompatibleCreative".
5. 3 to 5 prioritized findings.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            'You are an expert technical SEO strategist specializing in talent portfolios, Schema.org Knowledge Graph optimization, and editorial image search.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              optimizedTitle: { type: Type.STRING },
              optimizedMetaDescription: { type: Type.STRING },
              recommendedKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              findings: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    area: { type: Type.STRING },
                    priority: { type: Type.STRING },
                    issue: { type: Type.STRING },
                    recommendation: { type: Type.STRING },
                    actionType: { type: Type.STRING },
                    targetId: { type: Type.STRING },
                    suggestedValue: { type: Type.STRING },
                  },
                },
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/seo/optimize-shoot', async (req: Request, res: Response) => {
    try {
      const { modelName, shoot, imageBase64, imageMimeType } = req.body;
      const ai = getAiClient();

      const textPrompt = `Optimize the SEO metadata and accessibility attributes for this fashion portfolio shoot.
Model Name: ${modelName}
Required Keywords: ${REQUIRED_KEYWORDS.join(', ')}
Shoot Title: ${shoot.title}
Category: ${shoot.category}
Publication / Client: ${shoot.publication}
Photographer: ${shoot.photographer}
Location: ${shoot.location}
Year: ${shoot.year}
Current Alt Text: ${shoot.altText || 'None'}

Return:
- altText: Vivid, natural, WCAG-compliant and Google Images description (95-145 characters) describing Sebastian Markiewicz, garment/styling, and lighting without keyword stuffing.
- caption: Polished editorial caption describing the mood, garment, or setting (1-2 sentences).
- seoKeywords: 4 targeted search keywords.
- schemaDescription: Concise ImageObject structured data description.`;

      const contents =
        imageBase64 && imageMimeType
          ? {
              parts: [
                {
                  inlineData: {
                    mimeType: imageMimeType,
                    data: imageBase64,
                  },
                },
                { text: textPrompt },
              ],
            }
          : textPrompt;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents,
        config: {
          systemInstruction:
            'You are a fashion editorial archivist and technical image SEO specialist.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              altText: { type: Type.STRING },
              caption: { type: Type.STRING },
              seoKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              schemaDescription: { type: Type.STRING },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/outreach/pitch', async (req: Request, res: Response) => {
    try {
      const { profile, targetCategory, customTarget, featuredShoot } = req.body;
      const ai = getAiClient();

      const prompt = `You are helping independent model & creative director Sebastian Markiewicz (Compatible Creative) reach out to fashion publications and casting platforms for editorial features.

Model Profile:
- Name: ${profile.name}
- Tagline: ${profile.tagline}
- Locations: ${profile.location}
- Agency: ${profile.agency}
- Required Keywords: ${REQUIRED_KEYWORDS.join(', ')}
- Featured Shoot: "${featuredShoot?.title || 'Editorial Archive'}" (${featuredShoot?.publication || 'Portfolio'})

Outreach Category: ${targetCategory}
Target Publication / Niche Focus: ${customTarget || 'Leading independent fashion magazines, casting directories, and photography platforms'}

Use Google Search to find real, relevant editorial publications, fashion directories, or submission platforms matching this outreach category, and draft a personalized, concise press outreach pitch.

Return strictly valid JSON inside your response with this exact shape:
{
  "publicationName": "Specific target publication or directory name",
  "targetUrl": "Primary website URL of the target",
  "domainFocus": "Short description of the publication's editorial focus",
  "pitchAngle": "1-sentence summary of the editorial hook",
  "emailSubject": "Compelling, non-spammy subject line",
  "emailBody": "Polished 3-paragraph outreach email ready to send"
}`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const rawText = (response.text ?? '').trim();
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      let parsed: Record<string, string> = {};
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Could not parse structured pitch response from Gemini.');
      }

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const sources = chunks
        .filter((c) => c.web?.uri)
        .map((c) => ({
          title: c.web?.title || c.web?.uri || 'Source',
          url: c.web?.uri || '',
        }))
        .slice(0, 5);

      res.json({
        publicationName: parsed.publicationName || customTarget || targetCategory,
        targetUrl: parsed.targetUrl || '',
        domainFocus: parsed.domainFocus || targetCategory,
        pitchAngle: parsed.pitchAngle || 'Editorial attribution & lookbook feature',
        emailSubject: parsed.emailSubject || `Editorial Feature & Credit Inquiry — ${profile.name}`,
        emailBody: parsed.emailBody || rawText,
        sources,
      });
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/editorial/generate', async (req: Request, res: Response) => {
    try {
      const { profile, topic, targetKeyword, tone, linkedShoots } = req.body;
      const ai = getAiClient();

      const prompt = `Write a high-fashion editorial lookbook story / blog article for ${profile.name} (${profile.agency}).

Required Keywords to weave in naturally: ${REQUIRED_KEYWORDS.join(', ')}
Topic / Angle: ${topic}
Primary Target SEO Keyword: ${targetKeyword}
Editorial Tone: ${tone || 'Refined editorial essay'}
Referenced Shoots:
${(linkedShoots || [])
  .map((s: { title: string; publication: string; photographer: string; location: string }) => `- ${s.title} (${s.publication}, photographed by ${s.photographer} in ${s.location})`)
  .join('\n')}`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            'You are a senior fashion features editor crafting search-optimized editorial monographs and runway essays.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              slug: { type: Type.STRING },
              metaDescription: { type: Type.STRING },
              readTime: { type: Type.STRING },
              excerpt: { type: Type.STRING },
              sections: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    heading: { type: Type.STRING },
                    body: { type: Type.STRING },
                  },
                },
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.use(
    '/assets/aistudio',
    express.static(path.resolve(process.cwd(), 'public/assets/aistudio'), {
      maxAge: '365d',
      immutable: true,
      setHeaders: (res) => {
        res.setHeader('X-Robots-Tag', 'all');
        res.setHeader('Access-Control-Allow-Origin', '*');
      },
    })
  );

  app.use(
    '/assets/instagram',
    express.static(path.resolve(process.cwd(), 'public/assets/instagram'), {
      maxAge: '365d',
      immutable: true,
      setHeaders: (res) => {
        res.setHeader('X-Robots-Tag', 'all');
        res.setHeader('Access-Control-Allow-Origin', '*');
      },
    })
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '365d',
        immutable: true,
        setHeaders: (res, filePath) => {
          if (/\.(html|xml|txt|json)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (req: Request, res: Response) => {
      const preRenderedFile = path.join(distDir, req.path, 'index.html');
      if ((req.path.startsWith('/blog') || req.path === '/gallery') && fs.existsSync(preRenderedFile)) {
        res.sendFile(preRenderedFile);
        return;
      }
      const indexPath = path.join(distDir, 'index.html');
      res.sendFile(indexPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
    void runDailySyndicationCycle();
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
