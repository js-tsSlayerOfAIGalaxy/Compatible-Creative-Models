import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Instagram, X } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_PROFILE_URL,
  getScheduledInstagramPosts,
} from '../utils/instagramCampaign';

export interface GalleryMediaItem {
  id: string;
  title: string;
  pillar: string;
  imageUrl: string;
  altText: string;
  caption: string;
  hashtags: string[];
  permalink: string;
  timestamp: string;
  mediaType?: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  isSatire?: boolean;
}

interface GalleryApiPayload {
  source: 'instagram_live' | 'instagram_feed' | 'campaign_feed';
  account: string;
  profileUrl: string;
  items: GalleryMediaItem[];
}

function buildFallbackItems(origin: string): GalleryMediaItem[] {
  const scheduled = getScheduledInstagramPosts(origin);
  const ordered = [
    ...scheduled.filter((p) => p.id === 'ig-00-nyfw-red-mesh'),
    ...scheduled.filter((p) => p.id !== 'ig-00-nyfw-red-mesh'),
  ];
  return ordered.map((post) => ({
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
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function InstagramGalleryPage() {
  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://compatible-creative-models.vercel.app';

  const [items, setItems] = useState<GalleryMediaItem[]>(() => buildFallbackItems(origin));
  const [accountHandle, setAccountHandle] = useState<string>(INSTAGRAM_HANDLE);
  const [profileUrl, setProfileUrl] = useState<string>(INSTAGRAM_PROFILE_URL);
  const [selectedPillar, setSelectedPillar] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isLiveSource, setIsLiveSource] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadGallery = async () => {
      // 1. Try automated server endpoint (Meta Graph API, RSS/JSON feed bridge, or rotating @compatiblecreativemodels feed)
      try {
        const res = await fetch('/api/instagram/gallery');
        if (res.ok) {
          const data = (await res.json()) as GalleryApiPayload;
          if (!cancelled && Array.isArray(data.items) && data.items.length > 0) {
            setItems(data.items);
            if (data.account) setAccountHandle(data.account);
            if (data.profileUrl) setProfileUrl(data.profileUrl);
            setIsLiveSource(data.source === 'instagram_live' || data.source === 'instagram_feed');
            return;
          }
        }
      } catch {
        // Fall through to static JSON feed
      }

      // 2. Fallback to static /instagram-feed.json (e.g., on static Vercel hosting)
      try {
        const res = await fetch('/instagram-feed.json');
        if (res.ok) {
          const data = (await res.json()) as {
            account?: string;
            profileUrl?: string;
            queue?: Array<{
              id: string;
              title: string;
              pillar: string;
              imagePath?: string;
              imageUrl: string;
              altText: string;
              caption: string;
              hashtags: string[];
              targetUrl: string;
              scheduledAt: string;
              isSatire?: boolean;
            }>;
          };
          if (!cancelled && Array.isArray(data.queue) && data.queue.length > 0) {
            if (data.account) setAccountHandle(data.account);
            if (data.profileUrl) setProfileUrl(data.profileUrl);
            setItems(
              data.queue.map((post) => ({
                id: post.id,
                title: post.title,
                pillar: post.pillar,
                imageUrl: post.imagePath || post.imageUrl,
                altText: post.altText,
                caption: post.caption,
                hashtags: post.hashtags || [],
                permalink: post.targetUrl,
                timestamp: post.scheduledAt,
                mediaType: 'IMAGE',
                isSatire: post.isSatire,
              }))
            );
          }
        }
      } catch {
        // Keep synchronous campaign fallback items already rendered
      }
    };

    void loadGallery();
    const refreshTimer = window.setInterval(() => {
      void loadGallery();
    }, 10 * 60 * 1000);

    return () => {
      cancelled = true;
      window.clearInterval(refreshTimer);
    };
  }, []);

  const pillars = useMemo(() => {
    if (isLiveSource) return [];
    const unique = Array.from(new Set(items.map((item) => item.pillar).filter(Boolean)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [items, isLiveSource]);

  const filteredItems = useMemo(
    () =>
      selectedPillar === 'All'
        ? items
        : items.filter((item) => item.pillar === selectedPillar),
    [items, selectedPillar]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
        {/* Editorial Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-800/80 pb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs text-[#D4AF37]">
              <Instagram className="w-3.5 h-3.5" />
              <span>{accountHandle} · Automatic Feed</span>
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-normal text-zinc-100 tracking-tight">
              Gallery
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Curated visual stream from <span className="text-zinc-200">{accountHandle}</span> — runway frames, casting portraits, Compatible Music artwork, and studio dispatches updated automatically.
            </p>
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-zinc-100 text-[#050505] rounded-lg hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            Follow {accountHandle}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        {pillars.length > 0 && (
          <div
            className="inline-flex items-center gap-1 p-1 bg-[#0D0D0F] border border-zinc-800 rounded-lg overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Filter gallery by category"
          >
            {pillars.map((pillar) => {
              const active = selectedPillar === pillar;
              return (
                <button
                  key={pillar}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedPillar(pillar);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    active
                      ? 'bg-zinc-100 text-[#050505]'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {pillar}
                </button>
              );
            })}
          </div>
        )}

        {/* 3-Column Instagram Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="group relative rounded-2xl overflow-hidden border border-zinc-800/90 bg-[#0D0D0F] aspect-[4/5]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="w-full h-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <img
                  src={item.imageUrl}
                  alt={item.altText}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/95 via-black/65 to-transparent">
                  <div className="flex items-center gap-2 text-[11px] text-zinc-300 mb-1">
                    <span>{item.isSatire ? 'Satire & Humor' : item.pillar}</span>
                    {item.timestamp && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatDate(item.timestamp)}
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-xl text-zinc-100 leading-snug line-clamp-2">
                    {item.title}
                  </h2>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 z-10 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            aria-label="Close gallery lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-[1160px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 relative flex items-center justify-center max-h-[80vh] rounded-2xl overflow-hidden border border-zinc-800 bg-[#0A0A0C]">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.altText}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] w-auto object-contain"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="text-[#D4AF37]">{accountHandle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.isSatire ? 'Satire & Humor' : activeItem.pillar}</span>
                  {activeItem.timestamp && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {formatDate(activeItem.timestamp)}
                      </span>
                    </>
                  )}
                </div>
                <h3 className="font-display text-3xl text-zinc-100 leading-tight">
                  {activeItem.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300 whitespace-pre-line">
                  {activeItem.caption}
                </p>
                {activeItem.hashtags.length > 0 && (
                  <p className="text-xs font-mono text-zinc-500 pt-1">
                    {activeItem.hashtags.join(' ')}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-800">
                <a
                  href={activeItem.permalink || profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-zinc-100 text-[#050505] rounded-lg hover:bg-white transition-colors"
                >
                  {isLiveSource ? 'Open on Instagram' : 'View Feature'}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs text-zinc-300 border border-zinc-800 rounded-lg hover:border-zinc-600 transition-colors"
                >
                  {accountHandle}
                </a>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-800 gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-[#0D0D0F] text-zinc-300 hover:text-white"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-[#0D0D0F] text-zinc-300 hover:text-white"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
