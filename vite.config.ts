import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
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
} from './src/utils/annFeedBuilder.ts';
import {
  buildInstagramCampaignCsv,
  buildInstagramCampaignFeedJson,
  buildInstagramCampaignRssXml,
  getScheduledInstagramPosts,
} from './src/utils/instagramCampaign.ts';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toWebp(imageUrl: string): string {
  if (imageUrl.includes('/assets/aistudio/') && imageUrl.endsWith('.png')) {
    return imageUrl.replace(/\.png$/, '.webp');
  }
  return imageUrl;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Pre-render route-specific HTML shells for /blog and /blog/:slug so static hosts
          // (like Vercel) serve exact canonical URLs, article meta, and LCP WebP preloads
          // immediately in raw HTML without waiting for JavaScript execution.
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
          const siteOrigin = 'https://compatible-creative-models.vercel.app';

          const blogIndexUrl = `${siteOrigin}/blog`;
          const blogIndexTitle = 'Journal & Writing — Sebastian Markiewicz | Compatible Creative';
          const blogIndexDesc =
            'Runway and casting notes, Compatible Music highlights, and separate Satire & Personal Writing by Sebastian Markiewicz.';
          const portfolioNotes = DEFAULT_ARTICLES.filter((a) => a.editorialSection !== 'satire');
          const satirePieces = DEFAULT_ARTICLES.filter((a) => a.editorialSection === 'satire');
          const blogIndexRootHtml = `<div id="root">
      <header><a href="/">Compatible Creative</a> · <a href="/blog">Journal</a> · <a href="https://www.compatiblecreative.co.uk/">CompatibleCreative</a></header>
      <main>
        <h1>Journal &amp; Dispatches — Sebastian Markiewicz</h1>
        <p>${escapeHtml(blogIndexDesc)}</p>
        <section>
          <h2>Portfolio &amp; Runway Notes</h2>
          <ul>
            ${portfolioNotes
              .map(
                (a) =>
                  `<li><article><h3><a href="/blog/${escapeHtml(a.slug)}">${escapeHtml(a.title)}</a></h3><p>${escapeHtml(a.excerpt)}</p></article></li>`
              )
              .join('\n            ')}
          </ul>
        </section>
        <section id="satire-writing">
          <h2>Satire &amp; Personal Writing</h2>
          <ul>
            ${satirePieces
              .map(
                (a) =>
                  `<li><article><h3><a href="/blog/${escapeHtml(a.slug)}">${escapeHtml(a.title)}</a></h3><p>${escapeHtml(a.excerpt)}</p></article></li>`
              )
              .join('\n            ')}
          </ul>
        </section>
      </main>
    </div>`;
          const blogIndexHtml = baseHtml
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(blogIndexTitle)}</title>`)
            .replace(
              /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
              `<meta name="description" content="${escapeHtml(blogIndexDesc)}" />`
            )
            .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${blogIndexUrl}" />`)
            .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${blogIndexUrl}" />`)
            .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(blogIndexTitle)}" />`)
            .replace(
              /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:description" content="${escapeHtml(blogIndexDesc)}" />`
            )
            .replace(/<div id="root">[\s\S]*?<\/footer>\s*<\/div>/, blogIndexRootHtml);

          fs.mkdirSync(path.join(distDir, 'blog'), {recursive: true});
          fs.writeFileSync(path.join(distDir, 'blog.html'), blogIndexHtml, 'utf-8');
          fs.writeFileSync(path.join(distDir, 'blog', 'index.html'), blogIndexHtml, 'utf-8');

          for (const article of DEFAULT_ARTICLES) {
            const featuredImages = article.featuredImages || [];
            const linkedShoots = DEFAULT_SHOOTS.filter((s) => article.linkedShootIds.includes(s.id));
            const leadShoot = linkedShoots[0];
            const leadWebp =
              featuredImages[0]?.url ||
              (leadShoot ? toWebp(leadShoot.imageUrl) : '/assets/aistudio/image_e65c65a0.webp');
            const leadWebp640 = leadWebp.endsWith('New_York_Fashion_Week_Runway_Strut_a036edf4.webp')
              ? '/assets/aistudio/New_York_Fashion_Week_Runway_Strut_a036edf4-640.webp 640w, /assets/aistudio/New_York_Fashion_Week_Runway_Strut_a036edf4.webp 1200w'
              : leadWebp.endsWith('image_e65c65a0.webp')
              ? '/assets/aistudio/image_e65c65a0-640.webp 640w, /assets/aistudio/image_e65c65a0.webp 960w'
              : leadWebp.endsWith('image_2dfd57c7.webp')
              ? '/assets/aistudio/image_2dfd57c7-640.webp 640w, /assets/aistudio/image_2dfd57c7.webp 960w'
              : '';
            const articleUrl = `${siteOrigin}/blog/${article.slug}`;
            const fullLeadWebpUrl = `${siteOrigin}${leadWebp}`;
            const articleTitle = `${article.title} | Compatible Creative`;
            const bylineSection =
              article.editorialSection === 'satire'
                ? 'Satire &amp; Personal Writing · Compatible Creative'
                : 'Compatible Creative';
            const figuresHtml =
              featuredImages.length > 0
                ? featuredImages
                    .map(
                      (img) =>
                        `<figure><img src="${escapeHtml(img.url)}" alt="${escapeHtml(img.alt)}" title="${escapeHtml(img.title)}" /><figcaption>${escapeHtml(img.caption)}${img.credit ? ` (${escapeHtml(img.credit)})` : ''}</figcaption></figure>`
                    )
                    .join('\n          ')
                : linkedShoots
                    .map(
                      (s) =>
                        `<figure><img src="${escapeHtml(toWebp(s.imageUrl))}" alt="${escapeHtml(s.altText)}" title="${escapeHtml(s.title)}" /><figcaption>${escapeHtml(s.caption)} (${escapeHtml(s.location)})</figcaption></figure>`
                    )
                    .join('\n          ');

            const articleRootHtml = `<div id="root">
      <header><a href="/">Compatible Creative</a> · <a href="/blog">Journal</a> · <a href="https://www.compatiblecreative.co.uk/">CompatibleCreative</a></header>
      <main>
        <article>
          <h1>${escapeHtml(article.title)}</h1>
          <p>By <strong>Sebastian Markiewicz</strong> · ${bylineSection} · <time datetime="${escapeHtml(article.publishedAt)}">${escapeHtml(article.publishedAt)}</time></p>
          <p>${escapeHtml(article.excerpt)}</p>
          ${figuresHtml}
          ${article.sections
            .map(
              (sec) =>
                `<section><h2>${escapeHtml(sec.heading)}</h2>${sec.body
                  .split('\n\n')
                  .map((p) => `<p>${escapeHtml(p)}</p>`)
                  .join('')}</section>`
            )
            .join('\n          ')}
        </article>
      </main>
    </div>`;

            let routeHtml = baseHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(articleTitle)}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
                `<meta name="description" content="${escapeHtml(article.metaDescription)}" />`
              )
              .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${articleUrl}" />`)
              .replace(
                /<meta\s+name="thumbnail"\s+content="[^"]*"\s*\/>/,
                `<meta name="thumbnail" content="${fullLeadWebpUrl}" />`
              )
              .replace(
                /<link rel="image_src" href="[^"]*"\s*\/>/,
                `<link rel="image_src" href="${fullLeadWebpUrl}" />`
              )
              .replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="article" />`)
              .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${articleUrl}" />`)
              .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(articleTitle)}" />`)
              .replace(
                /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:description" content="${escapeHtml(article.metaDescription)}" />`
              )
              .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${fullLeadWebpUrl}" />`)
              .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(articleTitle)}" />`)
              .replace(
                /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:description" content="${escapeHtml(article.metaDescription)}" />`
              )
              .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${fullLeadWebpUrl}" />`)
              .replace(
                'href="/assets/aistudio/Red_Fishnet_Runway_Confidence_e91ddab1.webp"',
                `href="${leadWebp}"`
              )
              .replace(/<div id="root">[\s\S]*?<\/footer>\s*<\/div>/, articleRootHtml);

            if (leadWebp640) {
              routeHtml = routeHtml.replace(
                '/assets/aistudio/Red_Fishnet_Runway_Confidence_e91ddab1-640.webp 640w, /assets/aistudio/Red_Fishnet_Runway_Confidence_e91ddab1.webp 1122w',
                leadWebp640
              );
            }

            const slugDir = path.join(distDir, 'blog', article.slug);
            fs.mkdirSync(slugDir, {recursive: true});
            fs.writeFileSync(path.join(distDir, 'blog', `${article.slug}.html`), routeHtml, 'utf-8');
            fs.writeFileSync(path.join(slugDir, 'index.html'), routeHtml, 'utf-8');
          }

          // Generate automated AI & ANN (HNSW vector graph) feeds from live portfolio data
          const generatedAt = new Date().toISOString();
          const feedInput = {
            origin: siteOrigin,
            profile: DEFAULT_PROFILE,
            shoots: DEFAULT_SHOOTS,
            articles: DEFAULT_ARTICLES,
            catalogLinks: OTHER_WORK_LINKS,
            faqs: COMPATIBLE_CREATIVE_FAQ,
            generatedAt,
          };
          const annIndex = buildAnnIndex(feedInput);
          const aiFeed = buildAiFeedDocument(feedInput);
          const aiFeedJsonl = buildAiFeedJsonl(feedInput);
          const trainingDatasetJsonl = buildTrainingDatasetJsonl(feedInput);
          const knowledgeTriplesJsonl = buildKnowledgeTriplesJsonl(feedInput);
          const llmsFull = buildLlmsFullMarkdown(feedInput);
          const wellKnownManifest = buildWellKnownManifest(siteOrigin, generatedAt, annIndex.stats);

          fs.writeFileSync(path.join(distDir, 'ann-index.json'), JSON.stringify(annIndex), 'utf-8');
          fs.writeFileSync(path.join(distDir, 'ai-feed.json'), JSON.stringify(aiFeed, null, 2), 'utf-8');
          fs.writeFileSync(path.join(distDir, 'ai-feed.jsonl'), aiFeedJsonl, 'utf-8');
          fs.writeFileSync(path.join(distDir, 'training-dataset.jsonl'), trainingDatasetJsonl, 'utf-8');
          fs.writeFileSync(path.join(distDir, 'knowledge-triples.jsonl'), knowledgeTriplesJsonl, 'utf-8');
          fs.writeFileSync(path.join(distDir, 'llms-full.txt'), llmsFull, 'utf-8');

          const wellKnownDir = path.join(distDir, '.well-known');
          fs.mkdirSync(wellKnownDir, {recursive: true});
          fs.writeFileSync(
            path.join(wellKnownDir, 'ai-feed.json'),
            JSON.stringify(wellKnownManifest, null, 2),
            'utf-8'
          );

          // Generate automated Instagram campaign feeds (RSS, JSON, CSV)
          const igNow = new Date(generatedAt);
          fs.writeFileSync(
            path.join(distDir, 'instagram-feed.json'),
            JSON.stringify(buildInstagramCampaignFeedJson(siteOrigin, igNow), null, 2),
            'utf-8'
          );
          fs.writeFileSync(
            path.join(distDir, 'instagram-feed.xml'),
            buildInstagramCampaignRssXml(siteOrigin, igNow),
            'utf-8'
          );
          fs.writeFileSync(
            path.join(distDir, 'instagram-campaign.csv'),
            buildInstagramCampaignCsv(siteOrigin, igNow),
            'utf-8'
          );

          // Pre-render /gallery static HTML shell for crawlers and instant social previews
          const galleryUrl = `${siteOrigin}/gallery`;
          const galleryTitle = 'Instagram Gallery — Sebastian Markiewicz | CompatibleCreative';
          const galleryDesc =
            'Automatic Instagram gallery stream from @compatiblecreativemodels featuring runway frames, casting portraits, and Compatible Music artwork for Sebastian Markiewicz.';
          const galleryPosts = getScheduledInstagramPosts(siteOrigin, igNow);
          const galleryRootHtml = `<div id="root">
      <header><a href="/">Compatible Creative</a> · <a href="/gallery">Gallery</a> · <a href="/blog">Journal</a> · <a href="https://www.instagram.com/compatiblecreativemodels/">@compatiblecreativemodels</a></header>
      <main>
        <h1>Gallery — @compatiblecreativemodels</h1>
        <p>${escapeHtml(galleryDesc)}</p>
        <section>
          ${galleryPosts
            .map(
              (p) =>
                `<figure><a href="${escapeHtml(p.targetUrl)}"><img src="${escapeHtml(p.imagePath)}" alt="${escapeHtml(p.altText)}" title="${escapeHtml(p.title)}" width="${p.width}" height="${p.height}" /></a><figcaption>${escapeHtml(p.title)} — ${escapeHtml(p.pillar)}</figcaption></figure>`
            )
            .join('\n          ')}
        </section>
      </main>
    </div>`;
          const galleryHtml = baseHtml
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(galleryTitle)}</title>`)
            .replace(
              /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
              `<meta name="description" content="${escapeHtml(galleryDesc)}" />`
            )
            .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${galleryUrl}" />`)
            .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${galleryUrl}" />`)
            .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(galleryTitle)}" />`)
            .replace(
              /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
              `<meta property="og:description" content="${escapeHtml(galleryDesc)}" />`
            )
            .replace(/<div id="root">[\s\S]*?<\/footer>\s*<\/div>/, galleryRootHtml);
          fs.mkdirSync(path.join(distDir, 'gallery'), {recursive: true});
          fs.writeFileSync(path.join(distDir, 'gallery.html'), galleryHtml, 'utf-8');
          fs.writeFileSync(path.join(distDir, 'gallery', 'index.html'), galleryHtml, 'utf-8');
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
