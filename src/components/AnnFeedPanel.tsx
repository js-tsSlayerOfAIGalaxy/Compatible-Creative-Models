import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Network,
  Search,
} from 'lucide-react';
import { COMPATIBLE_CREATIVE_FAQ, OTHER_WORK_LINKS } from '../data/defaultPortfolio';
import type { JournalArticle, ModelProfile, PortfolioShoot } from '../types';
import {
  buildAiFeedDocument,
  buildAiFeedJsonl,
  buildAnnIndex,
  buildKnowledgeTriplesJsonl,
  buildLlmsFullMarkdown,
  buildTrainingDatasetJsonl,
  buildWellKnownManifest,
  queryAnnIndex,
} from '../utils/annFeedBuilder';

interface AnnFeedPanelProps {
  profile: ModelProfile;
  shoots: PortfolioShoot[];
  articles: JournalArticle[];
  onNotify: (message: string) => void;
}

const SAMPLE_QUERIES = [
  'Who is Sebastian Markiewicz?',
  'CompatibleCreative official emails',
  'Compatible Music releases and Spotify',
  'Model measurements and London runway',
];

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

export function AnnFeedPanel({
  profile,
  shoots,
  articles,
  onNotify,
}: AnnFeedPanelProps) {
  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://compatible-creative-models.vercel.app';

  const [queryText, setQueryText] = useState(SAMPLE_QUERIES[0]);
  const [includeSatire, setIncludeSatire] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const feedInput = useMemo(
    () => ({
      origin,
      profile,
      shoots,
      articles,
      catalogLinks: OTHER_WORK_LINKS,
      faqs: COMPATIBLE_CREATIVE_FAQ,
    }),
    [origin, profile, shoots, articles]
  );

  const annIndex = useMemo(() => buildAnnIndex(feedInput), [feedInput]);

  const queryResult = useMemo(
    () => queryAnnIndex(annIndex, queryText || SAMPLE_QUERIES[0], { k: 6, includeSatire }),
    [annIndex, queryText, includeSatire]
  );

  const endpoints = useMemo(
    () => [
      {
        id: 'ai-feed',
        label: 'Structured AI Feed (JSON)',
        path: '/ai-feed.json',
        description: 'Canonical entity profile, official emails, catalog, and all blog articles.',
        onDownload: () =>
          triggerDownload(
            'ai-feed.json',
            JSON.stringify(buildAiFeedDocument(feedInput), null, 2),
            'application/json'
          ),
      },
      {
        id: 'ann-index',
        label: 'ANN HNSW Vector Graph (JSON)',
        path: '/ann-index.json',
        description: `${annIndex.dimensions}-dim cosine embeddings with 3-layer small-world neighbor links.`,
        onDownload: () =>
          triggerDownload('ann-index.json', JSON.stringify(annIndex), 'application/json'),
      },
      {
        id: 'jsonl',
        label: 'RAG Vector Corpus (JSONL)',
        path: '/ai-feed.jsonl',
        description: 'Line-delimited documents ready for Qdrant, Pinecone, Weaviate, or Vertex.',
        onDownload: () =>
          triggerDownload('ai-feed.jsonl', buildAiFeedJsonl(feedInput), 'application/x-ndjson'),
      },
      {
        id: 'training-dataset',
        label: 'Fine-Tuning Q&A Dataset (JSONL)',
        path: '/training-dataset.jsonl',
        description: 'Chat-format SFT instruction pairs for fine-tuning with satire disambiguation.',
        onDownload: () =>
          triggerDownload(
            'training-dataset.jsonl',
            buildTrainingDatasetJsonl(feedInput),
            'application/x-ndjson'
          ),
      },
      {
        id: 'knowledge-triples',
        label: 'Entity Knowledge Triples (JSONL)',
        path: '/knowledge-triples.jsonl',
        description: 'Subject–predicate–object factual graph edges for GraphRAG & KG ingestion.',
        onDownload: () =>
          triggerDownload(
            'knowledge-triples.jsonl',
            buildKnowledgeTriplesJsonl(feedInput),
            'application/x-ndjson'
          ),
      },
      {
        id: 'llms-full',
        label: 'Full-Text LLM Knowledge Base',
        path: '/llms-full.txt',
        description: 'Complete Markdown dump separating factual articles from satire writing.',
        onDownload: () =>
          triggerDownload('llms-full.txt', buildLlmsFullMarkdown(feedInput), 'text/plain'),
      },
      {
        id: 'well-known',
        label: 'Discovery Manifest (.well-known)',
        path: '/.well-known/ai-feed.json',
        description: 'Machine-readable AI ingestion manifest and satire disambiguation policy.',
        onDownload: () =>
          triggerDownload(
            'ai-feed-manifest.json',
            JSON.stringify(
              buildWellKnownManifest(origin, annIndex.generatedAt, annIndex.stats),
              null,
              2
            ),
            'application/json'
          ),
      },
    ],
    [annIndex, feedInput, origin]
  );

  const handleCopyUrl = async (id: string, path: string) => {
    await navigator.clipboard.writeText(`${origin}${path}`);
    setCopiedId(id);
    onNotify(`Copied ${origin}${path}`);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-8">
      {/* Architecture Overview */}
      <div className="rounded-2xl border border-zinc-800 bg-[#0D0D0F] p-6 lg:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs text-[#D4AF37]">
              <Network className="w-3.5 h-3.5" />
              <span>HNSW Cosine ANN · Automated AI Grounding</span>
            </div>
            <h3 className="font-display text-2xl lg:text-3xl text-zinc-100">
              Automated AI Feed &amp; Vector Graph
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Indexes every profile fact, official email, music catalog link, lookbook frame, and blog article into a 3-layer small-world Approximate Nearest Neighbor (ANN) network. Authoritative entity and studio pages are pinned to the top entry hub, while satire pieces are explicitly separated so AI models do not cite fiction as biography.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-3 shrink-0">
            <div className="rounded-xl border border-zinc-800 bg-[#050505] px-4 py-3">
              <p className="text-[11px] text-zinc-500">Total Vectors</p>
              <p className="font-mono text-lg text-zinc-100 tabular-nums">{annIndex.stats.totalNodes}</p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-[#050505] px-4 py-3">
              <p className="text-[11px] text-zinc-500">Dimensions</p>
              <p className="font-mono text-lg text-zinc-100 tabular-nums">{annIndex.dimensions}</p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-[#050505] px-4 py-3">
              <p className="text-[11px] text-zinc-500">Primary Facts</p>
              <p className="font-mono text-lg text-[#D4AF37] tabular-nums">
                {annIndex.stats.authoritativeFactNodes}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-[#050505] px-4 py-3">
              <p className="text-[11px] text-zinc-500">Satire Tagged</p>
              <p className="font-mono text-lg text-zinc-300 tabular-nums">
                {annIndex.stats.satireNodes}
              </p>
            </div>
          </div>
        </div>

        {/* Feed Endpoints Table */}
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
              {endpoints.map((ep) => (
                <tr key={ep.id} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <p className="text-zinc-100 font-medium">{ep.label}</p>
                    <p className="text-zinc-500 mt-0.5">{ep.description}</p>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-zinc-300 whitespace-nowrap">
                    {ep.path}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyUrl(ep.id, ep.path)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-zinc-800 text-zinc-300 hover:border-zinc-600 transition-colors"
                      >
                        {copiedId === ep.id ? (
                          <Check className="w-3 h-3 text-[#D4AF37]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={ep.onDownload}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-zinc-800 text-zinc-300 hover:border-zinc-600 transition-colors"
                      >
                        <Download className="w-3 h-3" />
                        Export
                      </button>
                      <a
                        href={ep.path}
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

      {/* Interactive ANN Retrieval Tester */}
      <div className="rounded-2xl border border-zinc-800 bg-[#0D0D0F] p-6 lg:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 className="font-display text-2xl text-zinc-100">
              Test ANN Semantic Retrieval
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Simulates greedy descent from entry hub{' '}
              <span className="font-mono text-zinc-300">{annIndex.entryPointId}</span> to layer 0 beam search.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={includeSatire}
              onChange={(e) => setIncludeSatire(e.target.checked)}
              className="accent-[#D4AF37]"
            />
            Include Satire &amp; Personal Writing
          </label>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Ask anything about Sebastian Markiewicz or CompatibleCreative..."
              className="w-full pl-10 pr-4 py-3 text-sm bg-[#050505] border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_QUERIES.map((sq) => (
              <button
                key={sq}
                type="button"
                onClick={() => setQueryText(sq)}
                className={`px-3 py-1.5 rounded-md text-xs border transition-colors ${
                  queryText === sq
                    ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5'
                    : 'border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-600'
                }`}
              >
                {sq}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-zinc-500 font-mono border-b border-zinc-800 pb-3">
          <span>Scanned: {queryResult.totalScanned} / {annIndex.stats.totalNodes} nodes</span>
          <span>Graph hops: {queryResult.hops}</span>
          <span>Layer hubs: L2={annIndex.stats.layerCounts['2'] ?? 0}, L1={annIndex.stats.layerCounts['1'] ?? 0}</span>
          <span>Avg degree: {annIndex.stats.averageDegree}</span>
        </div>

        <div className="space-y-3">
          {queryResult.hits.map((hit, idx) => (
            <article
              key={hit.id}
              className="rounded-xl border border-zinc-800 bg-[#050505] p-4 sm:p-5 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono text-[#D4AF37]">#{idx + 1}</span>
                  <span className="font-medium text-zinc-100">{hit.title}</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span
                    className={`px-2 py-0.5 rounded border ${
                      hit.contentNature === 'satire_humor'
                        ? 'border-amber-700/50 text-amber-300'
                        : hit.contentNature === 'authoritative_fact'
                        ? 'border-[#D4AF37]/50 text-[#D4AF37]'
                        : 'border-zinc-700 text-zinc-300'
                    }`}
                  >
                    {hit.contentNature === 'satire_humor'
                      ? 'Satire'
                      : hit.contentNature === 'authoritative_fact'
                      ? 'Primary Fact'
                      : 'Archive'}
                  </span>
                  <span className="text-zinc-400">
                    cos {hit.similarity.toFixed(3)} · L{hit.layer}
                  </span>
                </div>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">{hit.snippet}</p>
              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-zinc-600 truncate">{hit.id}</span>
                <a
                  href={hit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-zinc-300 hover:text-[#D4AF37] transition-colors shrink-0"
                >
                  Source
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
