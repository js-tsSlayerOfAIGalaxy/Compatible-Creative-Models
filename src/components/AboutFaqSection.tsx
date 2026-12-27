import type { FaqEntry } from '../data/defaultPortfolio';

interface AboutFaqSectionProps {
  faqs: FaqEntry[];
}

export function AboutFaqSection({ faqs }: AboutFaqSectionProps) {
  return (
    <section
      id="compatible-creative-overview"
      aria-labelledby="compatible-creative-heading"
      className="py-14 lg:py-20 border-t border-zinc-900"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mb-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-[#D4AF37]">
              Official Portfolio &amp; Music Hub
            </p>
            <h2
              id="compatible-creative-heading"
              className="font-display text-3xl lg:text-4xl font-normal text-zinc-100 tracking-tight"
            >
              About Sebastian Markiewicz
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <p>
              <strong className="text-zinc-100 font-medium">Sebastian Markiewicz</strong> is an independent runway and sportswear model, creative director, and electronic music producer behind{' '}
              <a
                href="https://www.compatiblecreative.co.uk/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-100 font-medium underline decoration-zinc-700 hover:decoration-[#D4AF37] underline-offset-4 transition-colors"
              >
                CompatibleCreative
              </a>{' '}
              (<strong className="text-zinc-100 font-medium">Compatible Creative</strong>). Explore art direction at{' '}
              <a
                href="https://www.compatiblecreative.co.uk/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-100 underline decoration-zinc-700 hover:decoration-[#D4AF37] underline-offset-4 transition-colors"
              >
                compatiblecreative.co.uk
              </a>
              ,{' '}
              <a
                href="https://www.beatport.com/artist/sebastian-markiewicz/311129"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-100 underline decoration-zinc-700 hover:decoration-[#D4AF37] underline-offset-4 transition-colors"
              >
                Sebastian Markiewicz Music &amp; Downloads on Beatport
              </a>
              ,{' '}
              <a
                href="https://soundcloud.com/sebastianmarkiewicz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-100 underline decoration-zinc-700 hover:decoration-[#D4AF37] underline-offset-4 transition-colors"
              >
                Sebastian Markiewicz / Compatible SoundCloud
              </a>
              , and{' '}
              <a
                href="https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-100 underline decoration-zinc-700 hover:decoration-[#D4AF37] underline-offset-4 transition-colors"
              >
                Listen to Sebastian Markiewicz Songs Spotify
              </a>
              .
            </p>
            <p className="text-zinc-400 text-sm">
              Casting directors and producers can review unretouched studio tests, runway frames, measurements (183 cm / 6&apos;0&quot;), and direct booking details below. Official inquiries:{' '}
              <a
                href="mailto:art@compatiblecreative.co.uk"
                className="text-zinc-200 underline decoration-zinc-700 hover:decoration-[#D4AF37] underline-offset-4 transition-colors"
              >
                art@compatiblecreative.co.uk
              </a>{' '}
              (Art &amp; Studio) ·{' '}
              <a
                href="mailto:music@compatiblecreative.co.uk"
                className="text-zinc-200 underline decoration-zinc-700 hover:decoration-[#D4AF37] underline-offset-4 transition-colors"
              >
                music@compatiblecreative.co.uk
              </a>{' '}
              (Music &amp; Licensing).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-2xl border border-zinc-800/90 bg-[#0D0D0F] p-6 lg:p-7 space-y-3"
            >
              <h3 className="font-display text-xl lg:text-2xl text-zinc-100 leading-snug">
                {faq.question}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
