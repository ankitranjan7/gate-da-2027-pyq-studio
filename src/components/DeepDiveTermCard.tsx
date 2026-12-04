import React from 'react'
import type { IndexedGlossaryTerm } from '../utils/glossaryIndex'
import { MathText } from './MathText'
import {
  ChevronDown,
  ChevronRight,
  Compass,
  Cpu,
  Sparkles,
  Link2,
  Layers,
} from 'lucide-react'

export interface DeepDiveTermCardProps {
  term: IndexedGlossaryTerm
  isExpanded: boolean
  onToggleExpand: () => void
  onSelectPrerequisite?: (prereqName: string) => void
  highlight?: boolean
}

export const DeepDiveTermCard: React.FC<DeepDiveTermCardProps> = ({
  term,
  isExpanded,
  onToggleExpand,
  onSelectPrerequisite,
  highlight = false,
}) => {
  const hasDeepFields = Boolean(
    term.whyItExists || (term.howItWorks && term.howItWorks.length > 0) || term.howItConnects
  )

  return (
    <article
      className="rounded-2xl border s-surface overflow-hidden min-w-0 transition"
      style={
        highlight
          ? {
              borderColor: 'var(--accent)',
              boxShadow: '0 0 0 1px var(--accent-border)',
            }
          : undefined
      }
    >
      {/* Clickable Header */}
      <button
        type="button"
        onClick={onToggleExpand}
        className="w-full text-left px-4 sm:px-5 py-3.5 flex items-start justify-between gap-3 cursor-pointer hover:bg-[var(--bg-hover)] transition"
      >
        <div className="flex items-start gap-2.5 min-w-0 flex-1">
          <span className="mt-0.5 s-text-muted shrink-0">
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </span>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${
                  term.source === 'foundation' ? 's-pill-formula' : 's-pill-accent'
                }`}
              >
                {term.source === 'foundation'
                  ? 'Zero-Prereq Foundation'
                  : term.trackShort || term.category}
              </span>
              {term.chapterTitle && (
                <span className="text-[11px] s-text-muted truncate max-w-[240px]">
                  <MathText text={term.chapterTitle} />
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-baseline gap-2">
              <h4 className="text-sm sm:text-base font-bold s-text-primary leading-snug">
                <MathText text={term.term} />
              </h4>
              {term.symbol && (
                <span className="px-2 py-0.5 rounded-md border s-pill-neutral font-mono text-[11px] max-w-full overflow-x-auto">
                  <MathText text={term.symbol} />
                </span>
              )}
            </div>

            {!isExpanded && (
              <p className="text-xs s-text-secondary line-clamp-2 leading-relaxed">
                <MathText text={term.plainEnglish} />
              </p>
            )}
          </div>
        </div>

        <span
          className="text-[11px] font-semibold shrink-0 mt-0.5"
          style={{ color: 'var(--accent-text)' }}
        >
          {isExpanded ? 'Collapse' : 'Deep Dive'}
        </span>
      </button>

      {/* Expanded 5-Part Zero-Prerequisite Mini-Lesson */}
      {isExpanded && (
        <div className="px-4 sm:px-5 pb-5 pt-3.5 border-t s-border space-y-3.5 min-w-0">
          {/* 1. What Is It? */}
          <div className="rounded-xl border s-rail-accent p-3.5 space-y-1">
            <div
              className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--accent-text)' }}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>1. What Is It? (Zero-Jargon Intuition)</span>
            </div>
            <div className="text-xs sm:text-sm s-text-primary leading-relaxed">
              <MathText text={term.plainEnglish} />
            </div>
          </div>

          {/* 2. Why Does It Exist? */}
          {term.whyItExists && (
            <div className="rounded-xl border s-inset p-3.5 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider s-text-muted">
                2. Why Does It Exist? (What Problem It Solves)
              </div>
              <div className="text-xs sm:text-sm s-text-primary leading-relaxed">
                <MathText text={term.whyItExists} />
              </div>
            </div>
          )}

          {/* 3. How It Works */}
          {term.howItWorks && term.howItWorks.length > 0 && (
            <div className="rounded-xl border s-rail-formula p-3.5 space-y-2">
              <div
                className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: 'var(--formula-text)' }}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>3. How It Actually Works (Ground Truth &amp; Symbols Decoded)</span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm s-text-primary leading-relaxed">
                {term.howItWorks.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      className="font-mono text-[11px] font-bold mt-0.5 shrink-0"
                      style={{ color: 'var(--formula-text)' }}
                    >
                      •
                    </span>
                    <div className="min-w-0 flex-1 whitespace-pre-line">
                      <MathText text={rule} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 4. Concrete Toy Example */}
          <div className="rounded-xl border s-elevated p-3.5 space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider s-text-primary flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>{hasDeepFields ? '4. Concrete Toy Example' : 'Concrete Example'}</span>
            </div>
            <div className="text-xs sm:text-sm s-text-primary leading-relaxed whitespace-pre-line">
              <MathText text={term.tinyExample} />
            </div>
          </div>

          {/* 5. How It Connects Here */}
          {term.howItConnects && (
            <div className="rounded-xl border s-rail-ok p-3.5 space-y-1">
              <div
                className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: 'var(--ok-text)' }}
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>5. How It Connects to GATE DA PYQs</span>
              </div>
              <div className="text-xs sm:text-sm s-text-primary leading-relaxed">
                <MathText text={term.howItConnects} />
              </div>
            </div>
          )}

          {/* Clickable Prerequisite Chain */}
          {term.prerequisiteTerms && term.prerequisiteTerms.length > 0 && onSelectPrerequisite && (
            <div className="rounded-xl border s-inset p-3 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold s-text-muted inline-flex items-center gap-1 mr-1">
                <Layers className="w-3 h-3" style={{ color: 'var(--formula)' }} />
                Need the basics underneath this? Click to unpack:
              </span>
              {term.prerequisiteTerms.map((pName) => (
                <button
                  key={pName}
                  type="button"
                  onClick={() => onSelectPrerequisite(pName)}
                  className="px-2.5 py-1 rounded-full border s-pill-formula text-[11px] font-semibold cursor-pointer hover:opacity-90 transition"
                >
                  {pName} →
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  )
}
