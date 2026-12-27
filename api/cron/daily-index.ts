import type { IncomingMessage, ServerResponse } from 'http';

const DEFAULT_ORIGIN = 'https://compatible-creative-models.vercel.app';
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

function resolveOrigin(req: IncomingMessage): string {
  const configured = process.env.SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  const forwardedHost = req.headers['x-forwarded-host'];
  const hostHeader = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) || req.headers.host;
  if (hostHeader && !hostHeader.startsWith('localhost') && !hostHeader.startsWith('127.0.0.1')) {
    const protoHeader = req.headers['x-forwarded-proto'];
    const proto = (Array.isArray(protoHeader) ? protoHeader[0] : protoHeader) || 'https';
    return `${proto}://${hostHeader}`;
  }
  return DEFAULT_ORIGIN;
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const cronSecret = process.env.CRON_SECRET?.trim();
  if (cronSecret) {
    const authHeader = req.headers.authorization;
    if (authHeader !== `Bearer ${cronSecret}`) {
      res.statusCode = 401;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ ok: false, error: 'Unauthorized' }));
      return;
    }
  }

  const origin = resolveOrigin(req);
  const host = new URL(origin).host;
  const keyLocation = `${origin}/${INDEXNOW_KEY}.txt`;
  const urlList = INDEXED_PATHS.map((p) => `${origin}${p}`);

  const results: Record<string, { ok: boolean; status?: number; detail?: string }> = {};

  // 1. Push all portfolio and blog URLs to IndexNow (Bing + AI Search crawlers)
  try {
    const indexNowRes = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation,
        urlList,
      }),
    });
    results.indexNow = {
      ok: indexNowRes.ok,
      status: indexNowRes.status,
    };
  } catch (err) {
    results.indexNow = {
      ok: false,
      detail: err instanceof Error ? err.message : 'IndexNow request failed',
    };
  }

  // 2. Notify Google's WebSub (PubSubHubbub) hub that /feed.xml and /atom.xml are active
  try {
    const feedUrls = [`${origin}/feed.xml`, `${origin}/atom.xml`];
    const webSubResponses = await Promise.all(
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
    results.webSub = {
      ok: webSubResponses.every((r) => r.ok),
      status: webSubResponses[0]?.status,
    };
  } catch (err) {
    results.webSub = {
      ok: false,
      detail: err instanceof Error ? err.message : 'WebSub ping failed',
    };
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(
    JSON.stringify({
      ok: true,
      ranAt: new Date().toISOString(),
      origin,
      submittedUrls: urlList.length,
      results,
    })
  );
}
