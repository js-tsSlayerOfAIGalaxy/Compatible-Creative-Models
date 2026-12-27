import type { IncomingMessage, ServerResponse } from 'http';

const DEFAULT_ORIGIN = 'https://compatible-creative-models.vercel.app';

interface CampaignPostItem {
  id: string;
  title: string;
  imagePath: string;
  targetPathOrUrl: string;
  altText: string;
  caption: string;
  hashtags: string[];
}

const POSTS: CampaignPostItem[] = [
  {
    id: 'ig-00-nyfw-red-mesh',
    title: 'Red Mesh Runway — NYFW Walk',
    imagePath: '/assets/instagram/ig_00_nyfw_red_mesh.jpg',
    targetPathOrUrl: '/#comp-card',
    altText:
      'Sebastian Markiewicz walking a glossy dark New York Fashion Week runway wearing a red fishnet tank top, distressed denim micro-shorts, and red patent platform heels.',
    caption:
      'Red Mesh Runway — NYFW Walk.\n\nFull-length catwalk frame under blue stage lighting and backlit LED signage, now featured on the main portfolio and Comp Card at compatible-creative-models.vercel.app.\n\nFollow @compatiblecreativemodels & explore compatiblecreative.co.uk.\n\nDirect Booking (LDN · WAW · NYC): sebastian@compatiblecreative.com',
    hashtags: ['#SebastianMarkiewicz', '#CompatibleCreativeModels', '#CompatibleCreative', '#NYFW', '#RunwayWalk', '#EditorialFashion'],
  },
  {
    id: 'ig-01-evolution-portrait',
    title: 'Expanding the Canvas — @compatiblecreativemodels',
    imagePath: '/assets/instagram/ig_01_evolution_portrait.jpg',
    targetPathOrUrl: '/blog/expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz',
    altText: 'High-contrast crimson and black ink portrait of founder Sebastian Markiewicz from the official compatiblecreative.co.uk archive.',
    caption:
      'Expanding the canvas with @compatiblecreativemodels — a curated showcase for portraiture, runway concepts, and emerging talent linked to CompatibleCreative (compatiblecreative.co.uk), founded by Sebastian Markiewicz.\n\nRead the full feature at the link in bio and explore compatiblecreative.co.uk.\n\nArt & Studio: art@compatiblecreative.co.uk\nDirect Booking: sebastian@compatiblecreative.com',
    hashtags: ['#CompatibleCreativeModels', '#SebastianMarkiewicz', '#CompatibleCreative', '#EditorialPhotography', '#TalentDiscovery', '#CreativeDirection'],
  },
  {
    id: 'ig-02-london-runway',
    title: 'Vertical LED — London Catwalk Presentation',
    imagePath: '/assets/instagram/ig_02_london_runway.jpg',
    targetPathOrUrl: '/blog/compatible-creative-sebastian-markiewicz-catwalk-runway-notes',
    altText: 'Sebastian Markiewicz walking a dark reflective catwalk wearing a lime-green athletic singlet between vertical LED columns.',
    caption:
      'Vertical LED — London Catwalk Presentation.\n\nHolding clean line and relaxed pacing under stark stage columns in technical athleticwear. Full lookbook, measurements (183 cm / 6\'0"), and Comp Card available via link in bio.\n\nDirect Booking (LDN · WAW · NYC): sebastian@compatiblecreative.com',
    hashtags: ['#SebastianMarkiewicz', '#CompatibleCreative', '#LondonRunway', '#MenswearModel', '#Athleticwear', '#CatwalkPhotography'],
  },
  {
    id: 'ig-03-cmp049-release',
    title: 'Compatible Music — CMP049: Moving Forward / Helios Rising',
    imagePath: '/assets/instagram/ig_03_cmp049_release.jpg',
    targetPathOrUrl: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
    altText: 'Brutalist monochrome cover artwork for CMP049 Moving Forward / Helios Rising featuring remixes by Sebastian Markiewicz on Compatible Music.',
    caption:
      'Compatible Music — CMP049: Moving Forward / Helios Rising.\n\nDeep, hypnotic electronic soundscapes bridging club culture and visual direction. Stream Sebastian Markiewicz on Spotify, Beatport, and SoundCloud, and browse the full album archive at compatiblecreative.co.uk/albums/compatible-music/.\n\nMusic & Licensing: music@compatiblecreative.co.uk',
    hashtags: ['#CompatibleMusic', '#SebastianMarkiewicz', '#CompatibleCreative', '#ProgressiveHouse', '#UndergroundTechno', '#Beatport'],
  },
  {
    id: 'ig-04-sportswear-casting',
    title: 'Warm Practical — Sportswear Casting Portrait',
    imagePath: '/assets/instagram/ig_04_sportswear_casting.jpg',
    targetPathOrUrl: '/#comp-card',
    altText: 'Full-length portrait of Sebastian Markiewicz standing beside warm lamp light in a bright green athletic singlet with white trim.',
    caption:
      'Unretouched casting study in warm practical light — natural posture, athletic cut, and full-length proportions.\n\nSpecs: 183 cm / 6\'0" · Chest 104 cm · Waist 84 cm · Hip 100 cm · Shoe EU 44 / US 10.5.\n\nDownload the Comp Card or inquire directly: sebastian@compatiblecreative.com',
    hashtags: ['#SebastianMarkiewicz', '#CompatibleCreativeModels', '#CastingPolaroid', '#SportswearModel', '#LondonModels', '#CompCard'],
  },
  {
    id: 'ig-05-cmp048-tremor',
    title: 'Compatible Music — CMP048: R.E.C. Tremor EP',
    imagePath: '/assets/instagram/ig_05_cmp048_tremor.jpg',
    targetPathOrUrl: 'https://www.beatport.com/artist/sebastian-markiewicz/311129',
    altText: 'Terracotta desert landscape sleeve artwork for CMP048 R.E.C. Tremor EP featuring remixes from Sebastian Markiewicz and Dj Samer on Compatible Music.',
    caption:
      'Archive spotlight: CMP048 — R.E.C. Tremor EP with remixes from Sebastian Markiewicz and Dj Samer on Compatible Music.\n\nArtwork, sound, and curation under one roof at CompatibleCreative. Find Sebastian Markiewicz Music & Downloads on Beatport and mixes on SoundCloud.\n\nLicensing: music@compatiblecreative.co.uk',
    hashtags: ['#CompatibleMusic', '#SebastianMarkiewicz', '#CompatibleCreative', '#DeepHouse', '#SoundCloud', '#AlbumArtwork'],
  },
  {
    id: 'ig-06-compatible-music-emblem',
    title: 'Compatible Music — Independent Since 2013',
    imagePath: '/assets/instagram/ig_06_compatible_music_emblem.jpg',
    targetPathOrUrl: 'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    altText: 'Minimalist concentric grey arc emblem of Compatible Music on deep charcoal background.',
    caption:
      'Founded in Manchester in 2013, Compatible Music laid the foundation for everything CompatibleCreative and Compatible-Creative-Models build today: rhythm, lighting, atmosphere, and authentic talent curation.\n\nListen to Sebastian Markiewicz on Spotify and explore the studio archive at compatiblecreative.co.uk.\n\nArt: art@compatiblecreative.co.uk · Music: music@compatiblecreative.co.uk',
    hashtags: ['#CompatibleCreative', '#CompatibleMusic', '#SebastianMarkiewicz', '#SpotifyArtist', '#CreativeStudio', '#IndependentLabel'],
  },
  {
    id: 'ig-07-nyfw-satire',
    title: 'Satire & Humor — Silent Night, Loud Sequin',
    imagePath: '/assets/instagram/ig_07_nyfw_satire.jpg',
    targetPathOrUrl: '/blog/tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut',
    altText: 'Satirical fashion runway visual featuring Sebastian Markiewicz walking a glossy black New York catwalk in red sequined briefs and sneakers.',
    caption:
      '[Satire & Personal Writing] "Silent Night, Loud Sequin" — a tongue-in-cheek fashion dispatch imagining holiday intimate apparel visible from international airspace.\n\nRead the full satirical column in the separate Satire & Personal Writing section of the journal (link in bio).',
    hashtags: ['#FashionSatire', '#SebastianMarkiewicz', '#CompatibleCreative', '#RunwayHumor', '#EditorialWriting', '#NYFWParody'],
  },
];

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
  const cronSecret = process.env.CRON_SECRET?.trim();
  if (cronSecret && req.headers.authorization !== `Bearer ${cronSecret}`) {
    res.statusCode = 401;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ ok: false, error: 'Unauthorized' }));
    return;
  }

  const origin = resolveOrigin(req);
  const now = new Date();
  const dayNum = Math.floor(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / (24 * 60 * 60 * 1000)
  );
  const selected = POSTS[dayNum % POSTS.length];
  const imageUrl = `${origin}${selected.imagePath}`;
  const targetUrl = selected.targetPathOrUrl.startsWith('http')
    ? selected.targetPathOrUrl
    : `${origin}${selected.targetPathOrUrl}`;
  const fullCaption = `${selected.caption}\n\n${selected.hashtags.join(' ')}`;

  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  // 1. Direct Meta Instagram Graph API auto-publish when credentials are set in server env
  const igUserId = process.env.IG_USER_ID?.trim();
  const igAccessToken = process.env.IG_ACCESS_TOKEN?.trim();
  if (igUserId && igAccessToken) {
    try {
      const containerParams = new URLSearchParams({
        image_url: imageUrl,
        caption: fullCaption,
        alt_text: selected.altText,
        access_token: igAccessToken,
      });
      const containerRes = await fetch(
        `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}/media`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: containerParams.toString(),
        }
      );
      const containerData = (await containerRes.json()) as { id?: string; error?: { message?: string } };
      if (!containerRes.ok || !containerData.id) {
        res.statusCode = 502;
        res.end(JSON.stringify({ ok: false, mode: 'instagram_graph_api', error: containerData.error?.message || 'Failed to create media container.' }));
        return;
      }

      const publishParams = new URLSearchParams({
        creation_id: containerData.id,
        access_token: igAccessToken,
      });
      const publishRes = await fetch(
        `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}/media_publish`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: publishParams.toString(),
        }
      );
      const publishData = (await publishRes.json()) as { id?: string; error?: { message?: string } };
      if (!publishRes.ok || !publishData.id) {
        res.statusCode = 502;
        res.end(JSON.stringify({ ok: false, mode: 'instagram_graph_api', error: publishData.error?.message || 'Failed to publish media container.' }));
        return;
      }

      res.statusCode = 200;
      res.end(JSON.stringify({ ok: true, mode: 'instagram_graph_api', publishedId: publishData.id, post: { id: selected.id, title: selected.title, imageUrl, targetUrl } }));
      return;
    } catch (err) {
      res.statusCode = 502;
      res.end(JSON.stringify({ ok: false, mode: 'instagram_graph_api', error: err instanceof Error ? err.message : 'Graph API request failed.' }));
      return;
    }
  }

  // 2. Zapier / Make / Buffer webhook auto-post when INSTAGRAM_WEBHOOK_URL is set
  const webhookUrl = process.env.INSTAGRAM_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const resp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selected.id,
          title: selected.title,
          imageUrl,
          targetUrl,
          altText: selected.altText,
          caption: fullCaption,
          hashtags: selected.hashtags,
          account: '@compatiblecreativemodels',
          publishedAt: now.toISOString(),
        }),
      });
      res.statusCode = resp.ok ? 200 : 502;
      res.end(JSON.stringify({ ok: resp.ok, mode: 'webhook', status: resp.status, post: { id: selected.id, title: selected.title, imageUrl, targetUrl } }));
      return;
    } catch (err) {
      res.statusCode = 502;
      res.end(JSON.stringify({ ok: false, mode: 'webhook', error: err instanceof Error ? err.message : 'Webhook request failed.' }));
      return;
    }
  }

  // 3. Honest feed-ready fallback (no credentials set yet)
  res.statusCode = 200;
  res.end(
    JSON.stringify({
      ok: true,
      mode: 'feed_ready',
      autoPostConfigured: false,
      note: 'Configure IG_USER_ID + IG_ACCESS_TOKEN or INSTAGRAM_WEBHOOK_URL in server environment variables, or connect /instagram-feed.xml to Buffer/Zapier/Make.',
      feeds: {
        rss: `${origin}/instagram-feed.xml`,
        json: `${origin}/instagram-feed.json`,
        csv: `${origin}/instagram-campaign.csv`,
      },
      nextPost: { id: selected.id, title: selected.title, imageUrl, targetUrl },
    })
  );
}
