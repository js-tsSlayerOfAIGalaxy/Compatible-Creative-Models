import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  COMPATIBLE_CREATIVE_FAQ,
  DEFAULT_ARTICLES,
  DEFAULT_BACKLINKS,
  DEFAULT_PROFILE,
  DEFAULT_SHOOTS,
  OTHER_WORK_LINKS,
} from './data/defaultPortfolio';
import { AboutFaqSection } from './components/AboutFaqSection';
import { BookingModal } from './components/BookingModal';
import { CompCardSection } from './components/CompCardSection';
import { EditorialJournal } from './components/EditorialJournal';
import { Header, type ActiveView } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstagramGalleryPage } from './components/InstagramGalleryPage';
import { LookbookGallery } from './components/LookbookGallery';
import { OtherWorkSection } from './components/OtherWorkSection';
import { SeoStudio } from './components/SeoStudio';
import type {
  BacklinkTarget,
  JournalArticle,
  ModelProfile,
  PortfolioShoot,
} from './types';
import { syncDocumentSeo } from './utils/seoSync';

const STORAGE_KEYS = {
  profile: 'sebastian_cc_profile_v16',
  shoots: 'sebastian_cc_shoots_v16',
  articles: 'sebastian_cc_articles_v16',
  backlinks: 'sebastian_cc_backlinks_v16',
  lastBgSync: 'sebastian_cc_bg_seo_sync_ts',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function parseLocationRoute(): { view: ActiveView; blogSlug: string | null } {
  if (typeof window === 'undefined') {
    return { view: 'portfolio', blogSlug: null };
  }
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash;

  if (hash === '#studio') {
    return { view: 'studio', blogSlug: null };
  }
  if (pathname === '/gallery' || hash === '#gallery') {
    return { view: 'gallery', blogSlug: null };
  }
  if (pathname === '/blog') {
    return { view: 'blog', blogSlug: null };
  }
  if (pathname.startsWith('/blog/')) {
    const slug = decodeURIComponent(pathname.slice('/blog/'.length)).replace(/\/+$/, '');
    return { view: 'blog', blogSlug: slug || null };
  }
  if (hash === '#comp-card') {
    return { view: 'compcard', blogSlug: null };
  }
  if (hash === '#blog' || hash === '#journal') {
    return { view: 'blog', blogSlug: null };
  }
  if (hash.startsWith('#blog-')) {
    return { view: 'blog', blogSlug: hash.slice('#blog-'.length) || null };
  }
  if (hash.startsWith('#journal-')) {
    return { view: 'blog', blogSlug: hash.slice('#journal-'.length) || null };
  }
  return { view: 'portfolio', blogSlug: null };
}

export default function App() {
  const [profile, setProfile] = useState<ModelProfile>(() =>
    loadStored(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [shoots, setShoots] = useState<PortfolioShoot[]>(() =>
    loadStored(STORAGE_KEYS.shoots, DEFAULT_SHOOTS)
  );
  const [articles, setArticles] = useState<JournalArticle[]>(() =>
    loadStored(STORAGE_KEYS.articles, DEFAULT_ARTICLES)
  );
  const [backlinks, setBacklinks] = useState<BacklinkTarget[]>(() =>
    loadStored(STORAGE_KEYS.backlinks, DEFAULT_BACKLINKS)
  );

  const initialRoute = parseLocationRoute();
  const [activeView, setActiveView] = useState<ActiveView>(initialRoute.view);
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>(initialRoute.blogSlug);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    const syncFromLocation = () => {
      const next = parseLocationRoute();
      setActiveView(next.view);
      setSelectedBlogSlug(next.blogSlug);
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.shoots, JSON.stringify(shoots));
  }, [shoots]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.backlinks, JSON.stringify(backlinks));
  }, [backlinks]);

  useEffect(() => {
    const activeArticle =
      activeView === 'blog' && selectedBlogSlug
        ? articles.find((a) => a.slug === selectedBlogSlug) ?? null
        : null;
    const isBlogIndex = activeView === 'blog' && !selectedBlogSlug;
    const isGalleryPage = activeView === 'gallery';
    syncDocumentSeo(profile, shoots, articles, activeArticle, isBlogIndex, isGalleryPage);
  }, [profile, shoots, articles, activeView, selectedBlogSlug]);

  // Silent background SEO feed & discovery sync on the index page (throttled every 24h)
  useEffect(() => {
    if (typeof window === 'undefined' || activeView !== 'portfolio') return;
    const INTERVAL_MS = 24 * 60 * 60 * 1000;
    try {
      const last = Number(localStorage.getItem(STORAGE_KEYS.lastBgSync) || '0');
      if (Number.isFinite(last) && Date.now() - last < INTERVAL_MS) {
        return;
      }
      localStorage.setItem(STORAGE_KEYS.lastBgSync, String(Date.now()));
    } catch {
      return;
    }

    const trigger = () => {
      void fetch('/api/seo/background-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
      }).catch(() => {});
    };

    const timer = window.setTimeout(trigger, 2500);
    return () => window.clearTimeout(timer);
  }, [activeView]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((current) => (current === msg ? '' : current));
    }, 3200);
  };

  const navigateToPath = useCallback((path: string, view: ActiveView, blogSlug: string | null = null) => {
    setActiveView(view);
    setSelectedBlogSlug(blogSlug);
    if (typeof window !== 'undefined') {
      const currentFull = `${window.location.pathname}${window.location.hash}`;
      if (currentFull !== path) {
        window.history.pushState(null, '', path);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigate = (view: ActiveView) => {
    if (view === 'gallery') {
      navigateToPath('/gallery', 'gallery', null);
    } else if (view === 'blog') {
      navigateToPath('/blog', 'blog', null);
    } else if (view === 'compcard') {
      navigateToPath('/#comp-card', 'compcard', null);
    } else if (view === 'studio') {
      navigateToPath('/#studio', 'studio', null);
    } else {
      navigateToPath('/', 'portfolio', null);
    }
  };

  const handleOpenBlogArticle = (slug: string) => {
    navigateToPath(`/blog/${slug}`, 'blog', slug);
  };

  const handleResetAll = () => {
    setProfile(DEFAULT_PROFILE);
    setShoots(DEFAULT_SHOOTS);
    setArticles(DEFAULT_ARTICLES);
    setBacklinks(DEFAULT_BACKLINKS);
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    showToast('Restored default portfolio settings.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#F4F4F5]">
      <Header
        brandName={profile.agency}
        logoUrl={profile.logoUrl}
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenBooking={() => setBookingOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'portfolio' && (
          <>
            <HeroSection
              profile={profile}
              onExploreLookbook={() => {
                document
                  .getElementById('lookbook-section')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenCompCard={() => handleNavigate('compcard')}
            />

            <LookbookGallery shoots={shoots} />

            <OtherWorkSection links={OTHER_WORK_LINKS} />

            <EditorialJournal
              articles={articles}
              shoots={shoots}
              modelName={profile.name}
              otherWorkLinks={OTHER_WORK_LINKS}
              onSelectArticleSlug={handleOpenBlogArticle}
              onOpenBlogIndex={() => handleNavigate('blog')}
              onOpenPortfolio={() => handleNavigate('portfolio')}
            />

            <AboutFaqSection faqs={COMPATIBLE_CREATIVE_FAQ} />
          </>
        )}

        {activeView === 'gallery' && <InstagramGalleryPage />}

        {activeView === 'blog' && (
          <EditorialJournal
            articles={articles}
            shoots={shoots}
            modelName={profile.name}
            otherWorkLinks={OTHER_WORK_LINKS}
            isFullPage
            selectedSlug={selectedBlogSlug}
            onSelectArticleSlug={handleOpenBlogArticle}
            onOpenBlogIndex={() => handleNavigate('blog')}
            onOpenPortfolio={() => handleNavigate('portfolio')}
          />
        )}

        {activeView === 'compcard' && (
          <CompCardSection
            profile={profile}
            shoots={shoots}
            backlinks={backlinks}
            onOpenBooking={() => setBookingOpen(true)}
          />
        )}

        {activeView === 'studio' && (
          <SeoStudio
            profile={profile}
            shoots={shoots}
            articles={articles}
            backlinks={backlinks}
            onUpdateProfile={setProfile}
            onUpdateShoot={(updated) =>
              setShoots((prev) => prev.map((s) => (s.id === updated.id ? updated : s)))
            }
            onAddShoot={(created) => setShoots((prev) => [created, ...prev])}
            onPublishArticle={(article) => {
              setArticles((prev) => [article, ...prev]);
              handleOpenBlogArticle(article.slug);
            }}
            onAddBacklink={(target) => setBacklinks((prev) => [target, ...prev])}
            onUpdateBacklinkStatus={(id, status, securedUrl) =>
              setBacklinks((prev) =>
                prev.map((item) =>
                  item.id === id
                    ? { ...item, status, securedBacklinkUrl: securedUrl }
                    : item
                )
              )
            }
            onDeleteBacklink={(id) =>
              setBacklinks((prev) => prev.filter((item) => item.id !== id))
            }
            onResetAll={handleResetAll}
            onNotify={showToast}
          />
        )}
      </main>

      <footer className="border-t border-zinc-900 bg-[#050505] py-10 print:hidden">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-zinc-500">
          <div className="flex items-center gap-3.5">
            {profile.logoUrl && (
              <img
                src={profile.logoUrl.endsWith('.png') && profile.logoUrl.startsWith('/assets/aistudio/') ? profile.logoUrl.replace(/\.png$/, '.webp') : profile.logoUrl}
                alt={`${profile.agency} logo`}
                width={36}
                height={36}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-lg object-contain bg-black border border-zinc-800 p-1 shrink-0"
              />
            )}
            <div className="space-y-1">
              <p className="text-zinc-300 font-medium">
                {profile.agency} · {profile.name}
              </p>
              <p>
                {profile.location} · {profile.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('portfolio');
              }}
              className="hover:text-zinc-200 transition-colors"
            >
              Portfolio
            </a>
            <a
              href="/gallery"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('gallery');
              }}
              className="hover:text-zinc-200 transition-colors"
            >
              Gallery
            </a>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('blog');
              }}
              className="hover:text-zinc-200 transition-colors"
            >
              Blog
            </a>
            <a
              href="/#comp-card"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('compcard');
              }}
              className="hover:text-zinc-200 transition-colors"
            >
              Comp Card
            </a>
            <a
              href="https://www.compatiblecreative.co.uk/"
              target="_blank"
              rel="noopener noreferrer"
              title="CompatibleCreative — compatiblecreative.co.uk"
              className="hover:text-zinc-200 transition-colors"
            >
              CompatibleCreative
            </a>
            <a
              href="https://www.compatiblecreative.co.uk/albums/compatible-music/"
              target="_blank"
              rel="noopener noreferrer"
              title="Compatible Music - CompatibleCreative"
              className="hover:text-zinc-200 transition-colors"
            >
              Compatible Music
            </a>
            <a
              href="https://www.beatport.com/artist/sebastian-markiewicz/311129"
              target="_blank"
              rel="noopener noreferrer"
              title="Sebastian Markiewicz Music & Downloads on Beatport"
              className="hover:text-zinc-200 transition-colors"
            >
              Beatport
            </a>
            <a
              href="https://soundcloud.com/sebastianmarkiewicz"
              target="_blank"
              rel="noopener noreferrer"
              title="Sebastian Markiewicz / Compatible SoundCloud"
              className="hover:text-zinc-200 transition-colors"
            >
              SoundCloud
            </a>
            <a
              href="https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7"
              target="_blank"
              rel="noopener noreferrer"
              title="Listen to Sebastian Markiewicz Songs Spotify"
              className="hover:text-zinc-200 transition-colors"
            >
              Spotify
            </a>
            <a
              href="mailto:art@compatiblecreative.co.uk"
              title="CompatibleCreative Art & Studio Inquiries"
              className="hover:text-zinc-200 transition-colors"
            >
              art@compatiblecreative.co.uk
            </a>
            <a
              href="mailto:music@compatiblecreative.co.uk"
              title="CompatibleCreative Music & Licensing Inquiries"
              className="hover:text-zinc-200 transition-colors"
            >
              music@compatiblecreative.co.uk
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-200 transition-colors"
            >
              sitemap.xml
            </a>
            <a
              href="/image-sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-200 transition-colors"
            >
              image-sitemap.xml
            </a>
            <a
              href="/atom.xml"
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-200 transition-colors"
            >
              atom.xml
            </a>
            <a
              href="/feed.json"
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-200 transition-colors"
            >
              feed.json
            </a>
            <a
              href="/ai-feed.json"
              target="_blank"
              rel="noreferrer"
              title="Structured AI Knowledge Feed — CompatibleCreative & Sebastian Markiewicz"
              className="hover:text-zinc-200 transition-colors"
            >
              ai-feed.json
            </a>
            <a
              href="/ann-index.json"
              target="_blank"
              rel="noreferrer"
              title="HNSW ANN Vector Graph Index"
              className="hover:text-zinc-200 transition-colors"
            >
              ann-index.json
            </a>
            <a
              href="/llms-full.txt"
              target="_blank"
              rel="noreferrer"
              title="Complete LLM Knowledge Base"
              className="hover:text-zinc-200 transition-colors"
            >
              llms-full.txt
            </a>
            <a
              href="/training-dataset.jsonl"
              target="_blank"
              rel="noreferrer"
              title="Fine-Tuning Q&A Dataset (JSONL)"
              className="hover:text-zinc-200 transition-colors"
            >
              training-dataset.jsonl
            </a>
            <a
              href="/knowledge-triples.jsonl"
              target="_blank"
              rel="noreferrer"
              title="Entity Knowledge Graph Triples (JSONL)"
              className="hover:text-zinc-200 transition-colors"
            >
              knowledge-triples.jsonl
            </a>
            <a
              href="/instagram-feed.xml"
              target="_blank"
              rel="noreferrer"
              title="CompatibleCreative (@compatiblecreativemodels) Instagram Campaign RSS Feed"
              className="hover:text-zinc-200 transition-colors"
            >
              instagram-feed.xml
            </a>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="text-zinc-200 hover:text-[#D4AF37] transition-colors"
            >
              Direct Booking
            </button>

            <div className="flex items-center gap-2 pl-1 border-l border-zinc-800/90" aria-label="Social Media Links">
              <a
                href="https://www.facebook.com/compatiblecreative/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Compatible Creative on Facebook"
                title="Facebook — Compatible Creative"
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-[#0D0D0F] text-zinc-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/60 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3h2.8v8h3.4z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/compatiblecreativemodels/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="@compatiblecreativemodels on Instagram"
                title="Instagram — @compatiblecreativemodels"
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-[#0D0D0F] text-zinc-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/60 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://x.com/CompatibleArts"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Compatible Creative on X"
                title="X — @CompatibleArts"
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-[#0D0D0F] text-zinc-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/60 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      <BookingModal
        isOpen={bookingOpen}
        modelName={profile.name}
        agencyName={profile.agency}
        bookingEmail={profile.email}
        onClose={() => setBookingOpen(false)}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border border-zinc-700 bg-[#0D0D0F] text-xs text-zinc-100 shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
