import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Instagram,
} from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_PROFILE_URL,
  buildInstagramCampaignCsv,
  buildInstagramCampaignFeedJson,
  buildInstagramCampaignRssXml,
  getScheduledInstagramPosts,
} from '../utils/instagramCampaign';

interface InstagramCampaignPanelProps {
  onNotify: (message: string) => void;
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function InstagramCampaignPanel({ onNotify }: InstagramCampaignPanelProps) {
  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://compatible-creative-models.vercel.app';

  const [copiedId, setCopiedId] = useState<string | null>(null);

  const posts = useMemo(() => getScheduledInstagramPosts(origin), [origin]);

  const feedRows = useMemo(
    () => [
      {
        id: 'ig-rss',
        label: 'Instagram RSS Automation Feed',
        path: '/instagram-feed.xml',
        description: 'Standard RSS 2.0 with JPEG media tags for Zapier, Make, IFTTT, Buffer, or Metricool.',
        onExport: () =>
          triggerDownload('instagram-feed.xml', buildInstagramCampaignRssXml(origin), 'application/rss+xml'),
      },
      {
        id: 'ig-json',
        label: 'Campaign Schedule Feed (JSON)',
        path: '/instagram-feed.json',
        description: 'Structured 7-day rotating queue with exact JPEG URLs, captions, alt text, and hashtags.',
        onExport: () =>
          triggerDownload(
            'instagram-feed.json',
            JSON.stringify(buildInstagramCampaignFeedJson(origin), null, 2),
            'application/json'
          ),
      },
      {
        id: 'ig-csv',
        label: 'Bulk Scheduler CSV',
        path: '/instagram-campaign.csv',
        description: 'Ready to import into Meta Business Suite, Buffer, or Later for scheduled publishing.',
        onExport: () =>
          triggerDownload('instagram-campaign.csv', buildInstagramCampaignCsv(origin), 'text/csv'),
      },
    ],
    [origin]
  );

  const copyText = async (id: string, text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    onNotify(`Copied ${label}`);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-8">
      {/* Header & Automation Feeds */}
      <div className="rounded-2xl border border-zinc-800 bg-[#0D0D0F] p-6 lg:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs text-[#D4AF37]">
              <Instagram className="w-3.5 h-3.5" />
              <span>{INSTAGRAM_HANDLE} · Daily 11:00 UTC Rotation</span>
            </div>
            <h3 className="font-display text-2xl lg:text-3xl text-zinc-100">
              Automated Instagram Campaign Feed
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              A 7-post rotating visual campaign formatted as sRGB JPEG assets (1080×1080 and 1080×1350) with ready-to-publish captions, official <span className="text-zinc-200">compatiblecreative.co.uk</span> links, emails, alt text, and hashtags. Connect <span className="font-mono text-zinc-300">/instagram-feed.xml</span> to Buffer, Zapier, or Make—or add <span className="font-mono text-zinc-300">IG_USER_ID</span> and <span className="font-mono text-zinc-300">IG_ACCESS_TOKEN</span> in server secrets for direct daily Graph API publishing.
            </p>
          </div>
          <a
            href={INSTAGRAM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-zinc-100 text-[#050505] rounded-lg hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            Open {INSTAGRAM_HANDLE}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#050505]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-xs text-zinc-500">
                <th className="py-3 px-4 font-medium">Feed Artifact</th>
                <th className="py-3 px-4 font-medium">Endpoint</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70 text-xs">
              {feedRows.map((row) => (
                <tr key={row.id} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <p className="text-zinc-100 font-medium">{row.label}</p>
                    <p className="text-zinc-500 mt-0.5">{row.description}</p>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-zinc-300 whitespace-nowrap">
                    {row.path}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copyText(row.id, `${origin}${row.path}`, row.path)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-zinc-800 text-zinc-300 hover:border-zinc-600 transition-colors"
                      >
                        {copiedId === row.id ? (
                          <Check className="w-3 h-3 text-[#D4AF37]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={row.onExport}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-zinc-800 text-zinc-300 hover:border-zinc-600 transition-colors"
                      >
                        <Download className="w-3 h-3" />
                        Export
                      </button>
                      <a
                        href={row.path}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-zinc-800 text-zinc-300 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-colors"
                      >
                        Open
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 7-Day Visual Queue */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, idx) => {
          const dayLabel = idx === 0 ? 'Today · Next in Queue' : `Day +${idx}`;
          const dateLabel = post.scheduledAt.split('T')[0];
          return (
            <article
              key={post.id}
              className={`rounded-2xl border overflow-hidden flex flex-col bg-[#0D0D0F] ${
                post.isTodayFeatured ? 'border-[#D4AF37]/70' : 'border-zinc-800'
              }`}
            >
              <div className="aspect-[4/5] bg-black overflow-hidden border-b border-zinc-800">
                <img
                  src={post.imagePath}
                  alt={post.altText}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className={post.isTodayFeatured ? 'text-[#D4AF37]' : 'text-zinc-500'}>
                      {dayLabel}
                    </span>
                    <span className="text-zinc-500">{dateLabel} · {post.aspectRatio}</span>
                  </div>
                  <h4 className="font-display text-xl text-zinc-100 leading-snug">
                    {post.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed whitespace-pre-line line-clamp-5">
                    {post.caption}
                  </p>
                  <p className="text-[11px] font-mono text-zinc-500 leading-relaxed">
                    {post.hashtags.join(' ')}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-zinc-800/80">
                  <button
                    type="button"
                    onClick={() => copyText(post.id, post.fullCaptionWithTags, `caption for "${post.title}"`)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-zinc-100 text-[#050505] rounded-lg hover:bg-white transition-colors"
                  >
                    {copiedId === post.id ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedId === post.id ? 'Copied' : 'Copy Caption'}
                  </button>
                  <a
                    href={post.imagePath}
                    download
                    className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs text-zinc-300 border border-zinc-800 rounded-lg hover:border-zinc-600 transition-colors"
                    title="Download JPEG for Instagram"
                  >
                    <Download className="w-3.5 h-3.5" />
                    JPG
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
