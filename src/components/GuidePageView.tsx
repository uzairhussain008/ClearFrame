import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { ClearFrameLogo } from './ClearFrameLogo';
import { Footer } from './InfoSections';
import type {
  GuidePageData,
  GuideRichSegment,
  GuideSectionBlock,
} from '../seo/guidePages';

interface GuidePageViewProps {
  page: GuidePageData;
}

const GUIDE_MOBILE_NAV_LINKS = [
  { label: 'Workspace', href: '/' },
  { label: 'Video Watermark', href: '/remove-video-watermark' },
  { label: '4K Upscaler', href: '/4k-video-upscaler' },
  { label: 'Photo Watermark', href: '/remove-photo-watermark' },
  { label: 'Photo Upscaler', href: '/photo-upscaler' },
  { label: 'FAQ', href: '/#faq' },
] as const;

function renderRichSegments(segments: GuideRichSegment[]) {
  return segments.map((seg, idx) =>
    seg.href ? (
      <a
        key={idx}
        href={seg.href}
        className="font-medium text-sky-400 underline underline-offset-2 hover:text-sky-300 transition-colors"
      >
        {seg.text}
      </a>
    ) : (
      <React.Fragment key={idx}>{seg.text}</React.Fragment>
    )
  );
}

function renderSectionBlock(block: GuideSectionBlock, idx: number) {
  if (block.type === 'paragraph') {
    return (
      <p key={idx} className="text-base leading-[1.75] text-slate-300">
        {renderRichSegments(block.segments)}
      </p>
    );
  }
  if (block.type === 'ul') {
    return (
      <ul key={idx} className="list-disc space-y-2.5 pl-6 text-base leading-[1.75] text-slate-300">
        {block.items.map((item, itemIdx) => (
          <li key={itemIdx}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <ol key={idx} className="list-decimal space-y-2.5 pl-6 text-base leading-[1.75] text-slate-300">
      {block.items.map((item, itemIdx) => (
        <li key={itemIdx}>{item}</li>
      ))}
    </ol>
  );
}

export const GuidePageView: React.FC<GuidePageViewProps> = ({ page }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0B1120] text-slate-50">
      <header ref={headerRef} className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#0B1120]">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-3 xl:gap-6 px-4 py-4 sm:px-6">
          <a
            href="/"
            aria-label="ClearFrame Home"
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 whitespace-nowrap flex-shrink-0"
          >
            <ClearFrameLogo variant="dark" size="md" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            <a href="/" className="hover:text-sky-400 transition-colors whitespace-nowrap shrink-0">
              Workspace
            </a>
            <a
              href="/remove-video-watermark"
              className="hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              Remove Watermark
            </a>
            <a
              href="/4k-video-upscaler"
              className="hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              4K Upscaler
            </a>
            <a
              href="/remove-photo-watermark"
              className="hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              Photo Watermark
            </a>
            <a
              href="/photo-upscaler"
              className="hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              Photo Upscaler
            </a>
          </nav>

          <div className="flex items-center gap-2.5 flex-shrink-0">
            <a
              href="/"
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap flex-shrink-0"
            >
              Open ClearFrame
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="guide-mobile-menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-500/80 bg-slate-800/90 text-slate-50 transition-colors hover:border-sky-400 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 flex-shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="guide-mobile-menu"
            aria-label="Mobile navigation"
            className="xl:hidden max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-slate-800/80 bg-[#0B1120] px-4 py-3 sm:px-6"
          >
            <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
              {GUIDE_MOBILE_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-[#111A2E] hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 sm:hidden flex min-h-[44px] w-full items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                Open ClearFrame
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-[720px] flex-1 px-4 py-12 sm:px-6 sm:py-16">
        {page.kind === 'index' ? (
          <article className="space-y-10">
            <header className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                ClearFrame Guides
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-50"
                style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', lineHeight: 1.15 }}
              >
                {page.h1}
              </h1>
              <p className="text-base sm:text-lg leading-[1.75] text-slate-300">
                {page.intro}
              </p>
            </header>

            <section aria-labelledby="guides-list-heading" className="rounded-xl border border-slate-800 bg-[#111A2E] p-6 sm:p-8">
              <h2 id="guides-list-heading" className="font-display text-xl font-bold text-slate-50">
                All guides
              </h2>
              <ul className="mt-5 space-y-4">
                {page.guides.map((guide) => (
                  <li key={guide.href} className="border-b border-slate-800/80 pb-4 last:border-b-0 last:pb-0">
                    <a
                      href={guide.href}
                      className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                    >
                      <span>{guide.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <span className="text-base leading-[1.7] text-slate-300">: {guide.summary}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="guides-tools-heading" className="rounded-xl border border-slate-800 bg-[#111A2E] p-6 sm:p-8">
              <h2 id="guides-tools-heading" className="font-display text-xl font-bold text-slate-50">
                Tools
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {page.tools.map((tool) => (
                  <li key={tool.href}>
                    <a
                      href={tool.href}
                      className="flex min-h-[44px] items-center justify-between rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-500/60 hover:text-sky-300"
                    >
                      <span>{tool.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        ) : (
          <article className="space-y-10">
            <header className="space-y-4">
              <a
                href="/guides"
                className="inline-flex min-h-[36px] items-center text-xs font-semibold uppercase tracking-wider text-sky-400 hover:text-sky-300 transition-colors"
              >
                ← ClearFrame Guides
              </a>
              <h1
                className="font-display font-bold tracking-tight text-slate-50"
                style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.65rem)', lineHeight: 1.15 }}
              >
                {page.h1}
              </h1>
              <p className="text-base sm:text-lg leading-[1.75] text-slate-300">
                {page.intro}
              </p>
            </header>

            <div className="space-y-8">
              {page.sections.map((section) => (
                <section
                  key={section.heading}
                  className="space-y-4 rounded-xl border border-slate-800 bg-[#111A2E] p-6 sm:p-8"
                >
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.blocks.map((block, idx) => renderSectionBlock(block, idx))}
                  </div>
                </section>
              ))}
            </div>

            <section aria-labelledby="guide-faq-heading" className="space-y-4">
              <h2
                id="guide-faq-heading"
                className="font-display text-2xl font-bold tracking-tight text-slate-50"
              >
                Frequently asked questions
              </h2>
              <div className="divide-y divide-slate-800 overflow-hidden rounded-xl border border-slate-800 bg-[#111A2E]">
                {page.faqs.map((item) => (
                  <div key={item.question} className="px-6 py-5">
                    <h3 className="text-base font-semibold text-slate-100">{item.question}</h3>
                    <p className="mt-2 text-base leading-[1.7] text-slate-300">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section
              aria-labelledby="guide-related-tools-heading"
              className="rounded-xl border border-slate-800 bg-[#111A2E] p-6 sm:p-8"
            >
              <h2
                id="guide-related-tools-heading"
                className="font-display text-xl font-bold tracking-tight text-slate-50"
              >
                Related tools
              </h2>
              <ul className="mt-4 flex flex-wrap gap-3 text-sm font-medium">
                {page.relatedLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-2 text-slate-200 transition-colors hover:border-sky-500/60 hover:text-sky-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        )}
      </main>

      <Footer />
    </div>
  );
};
