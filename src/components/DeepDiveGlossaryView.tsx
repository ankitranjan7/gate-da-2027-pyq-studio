import React, { useMemo, useState } from 'react'
import {
  GLOSSARY_CATEGORIES,
  lookupGlossaryTerm,
  type GlossaryCategory,
  type GlossaryIndex,
  type IndexedGlossaryTerm,
} from '../utils/glossaryIndex'
import { DeepDiveTermCard } from './DeepDiveTermCard'
import { BookOpen, Search, ArrowLeft, Layers } from 'lucide-react'

export interface DeepDiveGlossaryViewProps {
  glossaryIndex: GlossaryIndex
  initialSearch?: string
}

export const DeepDiveGlossaryView: React.FC<DeepDiveGlossaryViewProps> = ({
  glossaryIndex,
  initialSearch = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory | 'all'>('Foundations')
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [expandedUid, setExpandedUid] = useState<string | null>(
    glossaryIndex.foundationTerms[0]?.uid || null
  )
  const [trail, setTrail] = useState<IndexedGlossaryTerm[]>([])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: glossaryIndex.allTerms.length }
    for (const t of glossaryIndex.allTerms) {
      counts[t.category] = (counts[t.category] || 0) + 1
    }
    return counts
  }, [glossaryIndex.allTerms])

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return glossaryIndex.allTerms.filter((t) => {
      if (!q && selectedCategory !== 'all' && t.category !== selectedCategory) return false
      if (q) {
        const hay = `${t.term} ${t.symbol || ''} ${t.plainEnglish} ${t.whyItExists || ''} ${
          t.howItConnects || ''
        } ${t.chapterTitle || ''} ${t.category}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [glossaryIndex.allTerms, selectedCategory, searchQuery])

  const handleJumpToPrerequisite = (fromTerm: IndexedGlossaryTerm, prereqName: string) => {
    const target = lookupGlossaryTerm(prereqName, glossaryIndex, fromTerm.chapterId)
    if (!target) return
    setTrail((prev) => [...prev, fromTerm])
    setSearchQuery('')
    setSelectedCategory(target.category)
    setExpandedUid(target.uid)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleStepBack = () => {
    if (trail.length === 0) return
    const prevTerm = trail[trail.length - 1]
    setTrail((t) => t.slice(0, -1))
    setSearchQuery('')
    setSelectedCategory(prevTerm.category)
    setExpandedUid(prevTerm.uid)
  }

  return (
    <div className="max-w-5xl mx-auto space-y-5 min-w-0">
      {/* Intro Hero */}
      <section className="rounded-2xl border s-surface s-rail-formula p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs">
            <BookOpen className="w-4 h-4 shrink-0" style={{ color: 'var(--formula)' }} />
            <span
              className="font-bold uppercase tracking-wider text-[11px]"
              style={{ color: 'var(--formula-text)' }}
            >
              Zero-Assumed-Knowledge Encyclopedia
            </span>
          </div>
          <h1 className="text-base sm:text-lg font-bold s-text-primary">
            Deep-Dive Glossary &amp; Prerequisites ({glossaryIndex.allTerms.length} Terms)
          </h1>
          <p className="text-xs s-text-secondary leading-relaxed">
            Never hit an unexplained word again. Every term breaks down{' '}
            <strong>What it is</strong>, <strong>Why it exists</strong>,{' '}
            <strong>How it works</strong>, a <strong>Toy Example</strong>, and clickable{' '}
            <strong>Prerequisite Chains</strong> (e.g., <em>Poisson PMF → PMF → Distribution → Random Variable</em>).
          </p>
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-3.5 h-3.5 s-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search PMF, Poisson, CLT, Eigen..."
            className="w-full pl-8 pr-3 py-2 rounded-xl border s-input text-xs"
          />
        </div>
      </section>

      {/* Prerequisite Drill-Down Breadcrumb */}
      {trail.length > 0 && (
        <div className="rounded-xl border s-pill-accent px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span className="font-semibold">Prerequisite Trail:</span>
            {trail.map((item, i) => (
              <span key={`${item.uid}-${i}`} className="opacity-85">
                {item.term} →
              </span>
            ))}
            <span className="font-bold">
              {glossaryIndex.allTerms.find((t) => t.uid === expandedUid)?.term || ''}
            </span>
          </div>
          <button
            type="button"
            onClick={handleStepBack}
            className="px-2.5 py-1 rounded-lg border s-btn-ghost text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Back to {trail[trail.length - 1].term}</span>
          </button>
        </div>
      )}

      {/* Category Filter Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory('all')
            setTrail([])
          }}
          className={`px-3 py-1.5 rounded-xl border text-xs font-semibold shrink-0 cursor-pointer transition ${
            selectedCategory === 'all' && !searchQuery ? 's-pill-accent' : 's-pill-neutral'
          }`}
        >
          All ({categoryCounts.all})
        </button>
        {GLOSSARY_CATEGORIES.map((cat) => {
          const count = categoryCounts[cat] || 0
          if (count === 0) return null
          const active = selectedCategory === cat && !searchQuery
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat)
                setSearchQuery('')
                setTrail([])
              }}
              className={`px-3 py-1.5 rounded-xl border text-xs font-medium shrink-0 cursor-pointer transition inline-flex items-center gap-1.5 ${
                active
                  ? cat === 'Foundations'
                    ? 's-pill-formula font-semibold'
                    : 's-pill-accent font-semibold'
                  : 's-pill-neutral'
              }`}
            >
              <span>{cat === 'Foundations' ? '★ Foundations (Start Here)' : cat}</span>
              <span className="font-mono text-[10px] opacity-80">{count}</span>
            </button>
          )
        })}
      </div>

      {/* Results List */}
      <div className="flex items-center justify-between text-[11px] font-mono s-text-muted px-0.5">
        <span>
          Showing {filteredTerms.length} term{filteredTerms.length === 1 ? '' : 's'}
          {searchQuery ? ` matching "${searchQuery}"` : ''}
        </span>
        {expandedUid && (
          <button
            type="button"
            onClick={() => setExpandedUid(null)}
            className="underline cursor-pointer hover:s-text-primary"
          >
            Collapse open card
          </button>
        )}
      </div>

      {filteredTerms.length === 0 ? (
        <div className="rounded-2xl border s-surface p-8 text-center space-y-2">
          <div className="text-sm font-semibold s-text-primary">No matching terms found.</div>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('Foundations')
            }}
            className="px-3.5 py-1.5 rounded-xl border s-btn-ghost text-xs font-semibold cursor-pointer"
          >
            Reset to Foundations
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTerms.map((term) => (
            <DeepDiveTermCard
              key={term.uid}
              term={term}
              isExpanded={expandedUid === term.uid}
              highlight={expandedUid === term.uid && trail.length > 0}
              onToggleExpand={() =>
                setExpandedUid((cur) => (cur === term.uid ? null : term.uid))
              }
              onSelectPrerequisite={(pName) => handleJumpToPrerequisite(term, pName)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
