import { useState } from 'react'
import { FileText, Sparkles } from 'lucide-react'
import { MacbookScroll } from '@/components/ui/macbook-scroll'
import { studyBuddyDisclosure, portfolioDisclosure } from '@/data/profile'

type PreviewKey = 'study-buddy' | 'portfolio'

function StudyBuddyPreview() {
  return (
    <div className="flex h-full w-full flex-col bg-canvas text-ivory">
      <div className="flex items-center justify-between border-b border-line px-3 py-2 sm:px-5 sm:py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-sage sm:h-2.5 sm:w-2.5" />
          <span className="text-[10px] font-semibold tracking-tight text-ivory sm:text-xs">
            Study Buddy
          </span>
        </div>
        <span className="rounded-full border border-sage/30 bg-sage/15 px-2 py-0.5 font-mono text-[8px] text-sage-bright sm:text-[10px]">
          study-buddy-phi-wine.vercel.app
        </span>
      </div>

      <div className="grid flex-1 grid-cols-12 gap-2 p-2.5 sm:gap-4 sm:p-4">
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-line bg-surface p-2.5 sm:rounded-xl sm:p-3.5">
          <div>
            <div className="flex items-center gap-1.5 text-[9px] font-semibold text-sage sm:text-[11px]">
              <FileText size={12} className="shrink-0" />
              <span>PDF Material</span>
            </div>
            <p className="mt-1.5 truncate text-[8px] leading-relaxed text-muted sm:mt-2 sm:text-[11px]">
              Linear_Algebra_Notes.pdf
            </p>
            <div className="mt-2 space-y-1.5 sm:mt-3">
              <div className="h-1.5 w-full rounded bg-line sm:h-2" />
              <div className="h-1.5 w-4/5 rounded bg-line sm:h-2" />
              <div className="h-1.5 w-3/5 rounded bg-sage/30 sm:h-2" />
            </div>
          </div>
          <div className="rounded-md border border-sage/20 bg-sage/10 px-2 py-1 text-[8px] text-sage-bright sm:text-[10px]">
            PDF text extraction
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between rounded-lg border border-line bg-surface p-2.5 sm:rounded-xl sm:p-3.5">
          <div className="space-y-2 sm:space-y-2.5">
            <div className="ml-auto max-w-[85%] rounded-lg bg-forest px-2.5 py-1.5 text-[8px] text-ivory sm:text-[11px]">
              Explain eigenvalues from chapter 3
            </div>
            <div className="rounded-lg border border-line bg-surface-elevated p-2 sm:p-2.5">
              <div className="flex items-center gap-1 text-[8px] font-semibold text-sage sm:text-[10px]">
                <Sparkles size={11} className="shrink-0" />
                <span>Matched Passage</span>
              </div>
              <p className="mt-1 text-[8px] leading-relaxed text-muted sm:text-[10px]">
                A non-zero vector v is an eigenvector of matrix A when Av = λv, scaling along its direction by λ.
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-md border border-line bg-canvas px-2.5 py-1.5 text-[8px] text-muted sm:text-[10px]">
            <span>Ask a question about your PDF...</span>
            <span className="rounded bg-sage px-1.5 py-0.5 text-canvas">Send</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function PortfolioPreview() {
  return (
    <div className="flex h-full w-full flex-col bg-canvas text-ivory">
      <div className="flex items-center justify-between border-b border-line px-3 py-2 sm:px-5 sm:py-2.5">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded border border-sage/30 bg-forest font-mono text-[8px] font-semibold text-sage sm:h-6 sm:w-6 sm:text-[9px]">
            ABD
          </span>
          <span className="text-[10px] font-semibold sm:text-xs">Ankit Dhabale</span>
        </div>
        <div className="flex items-center gap-2 text-[8px] text-muted sm:gap-3 sm:text-[10px]">
          <span>About</span>
          <span>Skills</span>
          <span>Projects</span>
          <span className="rounded-full bg-sage px-2 py-0.5 font-semibold text-canvas">
            Contact
          </span>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-12 items-center gap-3 px-3 py-3 sm:gap-5 sm:px-6 sm:py-5">
        <div className="col-span-7 space-y-1.5 sm:space-y-2.5">
          <span className="inline-block rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[7px] tracking-wider text-sage uppercase sm:text-[9px]">
            CS (AI/ML) · Year 1
          </span>
          <div className="font-serif text-lg leading-none font-semibold tracking-tight text-ivory sm:text-3xl">
            Ankit B <span className="italic text-sage">Dhabale.</span>
          </div>
          <p className="max-w-[92%] text-[8px] leading-relaxed text-muted sm:text-[11px]">
            First-year Computer Science student at Newtoon School of Technology.
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="rounded-md bg-sage px-2.5 py-1 text-[8px] font-semibold text-canvas sm:text-[10px]">
              View Projects
            </span>
            <span className="rounded-md border border-line bg-surface px-2.5 py-1 text-[8px] font-medium text-ivory sm:text-[10px]">
              Contact Me
            </span>
          </div>
        </div>

        <div className="col-span-5 flex h-full max-h-[155px] flex-col justify-between rounded-lg border border-line-strong bg-surface p-2.5 sm:max-h-[210px] sm:rounded-xl sm:p-3.5">
          <div className="flex items-center justify-between border-b border-line pb-1 font-mono text-[7px] text-muted sm:text-[8px]">
            <span>ankit@newtoon:~</span>
            <span className="text-sage">Year 1</span>
          </div>
          <div className="space-y-1.5 py-1">
            <div className="rounded border border-line bg-canvas/70 p-1.5">
              <div className="font-mono text-[7px] text-sage sm:text-[8px]">Current Track</div>
              <div className="text-[8px] font-semibold text-ivory sm:text-[10px]">CS (AI/ML)</div>
            </div>
            <div className="rounded border border-sage/25 bg-forest/60 p-1.5">
              <div className="font-mono text-[7px] text-sage-bright sm:text-[8px]">Project Preview</div>
              <div className="text-[8px] text-sage sm:text-[10px]">Study workspace</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MacbookScrollDemo() {
  const [activePreview, setActivePreview] = useState<PreviewKey>('study-buddy')

  return (
    <div
      id="showcase"
      className="mt-12 overflow-hidden rounded-3xl border border-line bg-surface px-4 py-7 shadow-sm sm:px-8 sm:py-10"
    >
      <div className="mx-auto mb-7 flex max-w-[780px] flex-col gap-4 sm:mb-9 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-sage uppercase">
            Interactive Device Showcase
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-ivory sm:text-3xl">
            Scroll-revealed workspace preview
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Choose MacBook preview screen"
          className="inline-flex w-fit rounded-xl border border-line bg-canvas p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activePreview === 'study-buddy'}
            onClick={() => setActivePreview('study-buddy')}
            className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              activePreview === 'study-buddy'
                ? 'bg-sage text-canvas'
                : 'text-muted hover:text-ivory'
            }`}
          >
            Study Buddy
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activePreview === 'portfolio'}
            onClick={() => setActivePreview('portfolio')}
            className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              activePreview === 'portfolio'
                ? 'bg-sage text-canvas'
                : 'text-muted hover:text-ivory'
            }`}
          >
            Portfolio
          </button>
        </div>
      </div>

      <p className="mx-auto mb-5 max-w-[780px] text-sm leading-relaxed text-muted">
        {studyBuddyDisclosure} {portfolioDisclosure}
      </p>

      <MacbookScroll>
        {activePreview === 'study-buddy' ? <StudyBuddyPreview /> : <PortfolioPreview />}
      </MacbookScroll>
    </div>
  )
}
