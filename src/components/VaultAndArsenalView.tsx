import React, { useMemo, useState } from 'react'
import type { ChapterData, UserProgressState } from '../types/curriculum'
import type { SubjectTrackMeta } from '../data/subjectTracks'
import { stripPreviewText } from '../utils/pyqCatalog'
import { MathText } from './MathText'
import {
  Bookmark,
  XCircle,
  Search,
  Zap,
  ChevronRight,
  CheckCircle2,
  FileText,
} from 'lucide-react'

export interface VaultAndArsenalViewProps {
  allChaptersOrdered: Array<{
    chapter: ChapterData
    track: SubjectTrackMeta
    trackChapterNumber: number
  }>
  progress: UserProgressState
  onOpenPyq: (chapterId: string, questionId: string, phase: 1 | 2) => void
  onToggleBookmark: (questionId: string) => void
}

export const VaultAndArsenalView: React.FC<VaultAndArsenalViewProps> = ({
  allChaptersOrdered,
  progress,
  onOpenPyq,
  onToggleBookmark,
}) => {
  const [subTab, setSubTab] = useState<'vault' | 'arsenal'>('vault')
  const [vaultFilter, setVaultFilter] = useState<'all' | 'missed' | 'bookmarked'>('all')
  const [arsenalQuery, setArsenalQuery] = useState('')

  const vaultItems = useMemo(() => {
    const items: Array<{
      chapter: ChapterData
      track: SubjectTrackMeta
      question: ChapterData['questions'][number]
      phase: 1 | 2
      missed: boolean
      bookmarked: boolean
      note: string
    }> = []

    for (const { chapter, track } of allChaptersOrdered) {
      for (const q of chapter.questions) {
        const attempt = progress.questionAttempts[q.id]
        const missed = Boolean(attempt && !attempt.correct)
        const bookmarked = Boolean(progress.bookmarkedQuestions[q.id])
        const note = progress.questionNotes[q.id] || ''
        if (!missed && !bookmarked && !note) continue
        if (vaultFilter === 'missed' && !missed) continue
        if (vaultFilter === 'bookmarked' && !bookmarked) continue
        items.push({
          chapter,
          track,
          question: q,
          phase: q.tier === 'pyq' ? 1 : 2,
          missed,
          bookmarked,
          note,
        })
      }
    }
    return items
  }, [allChaptersOrdered, progress, vaultFilter])

  const arsenalCards = useMemo(() => {
    const qLower = arsenalQuery.trim().toLowerCase()
    const list: Array<{
      id: string
      chapterTitle: string
      trackShort: string
      badge: string
      whenYouSpot: string
      directWeaponLatex: string
      instantRule: string
      oneFatalTrap: string
    }> = []
    for (const { chapter, track } of allChaptersOrdered) {
      for (const card of chapter.arsenalCards) {
        if (qLower) {
          const hay = `${card.badge} ${card.whenYouSpot} ${card.instantRule} ${card.oneFatalTrap} ${chapter.title} ${track.title}`.toLowerCase()
          if (!hay.includes(qLower)) continue
        }
        list.push({
          id: `${chapter.id}-${card.id}`,
          chapterTitle: chapter.title,
          trackShort: track.shortTitle,
          badge: card.badge,
          whenYouSpot: card.whenYouSpot,
          directWeaponLatex: card.directWeaponLatex,
          instantRule: card.instantRule,
          oneFatalTrap: card.oneFatalTrap,
        })
      }
    }
    return list
  }, [allChaptersOrdered, arsenalQuery])

  return (
    <div className="max-w-5xl mx-auto space-y-5 min-w-0">
      {/* Sub-View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl border s-surface gap-1">
          <button
            type="button"
            onClick={() => setSubTab('vault')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
              subTab === 'vault' ? 's-btn-primary' : 's-text-secondary'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Error &amp; Bookmark Vault ({vaultItems.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('arsenal')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
              subTab === 'arsenal' ? 's-btn-primary' : 's-text-secondary'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Formula Arsenal ({arsenalCards.length})</span>
          </button>
        </div>

        {subTab === 'vault' ? (
          <div className="flex items-center gap-1.5">
            {(
              [
                ['all', 'All'],
                ['missed', 'Missed Only'],
                ['bookmarked', 'Bookmarked'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setVaultFilter(k)}
                className={`px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer ${
                  vaultFilter === k ? 's-pill-accent font-semibold' : 's-pill-neutral'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        ) : (
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 s-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={arsenalQuery}
              onChange={(e) => setArsenalQuery(e.target.value)}
              placeholder="Search formula, trap, subject..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl border s-input text-xs"
            />
          </div>
        )}
      </div>

      {subTab === 'vault' ? (
        vaultItems.length === 0 ? (
          <div className="rounded-2xl border s-surface p-8 text-center space-y-2">
            <CheckCircle2
              className="w-7 h-7 mx-auto"
              style={{ color: 'var(--ok)' }}
            />
            <div className="text-sm font-bold s-text-primary">Your Error Vault is clean!</div>
            <p className="text-xs s-text-muted max-w-md mx-auto">
              Every PYQ you miss, bookmark, or attach a personal note to automatically lands here
              for fast evening revision.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {vaultItems.map(({ chapter, track, question, phase, missed, bookmarked, note }) => (
              <div
                key={question.id}
                className="rounded-2xl border s-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {missed && (
                      <span className="px-2 py-0.5 rounded-full border s-pill-bad text-[10px] font-semibold inline-flex items-center gap-1">
                        <XCircle className="w-3 h-3" /> Missed
                      </span>
                    )}
                    {bookmarked && (
                      <span className="px-2 py-0.5 rounded-full border s-pill-formula text-[10px] font-semibold inline-flex items-center gap-1">
                        <Bookmark className="w-3 h-3" /> Bookmarked
                      </span>
                    )}
                    <span className="font-mono font-bold s-text-primary">
                      {question.sourceLabel}
                    </span>
                    <span className="s-text-muted">·</span>
                    <span style={{ color: 'var(--accent-text)' }} className="font-semibold">
                      {track.shortTitle}
                    </span>
                    <span className="s-text-muted truncate max-w-[220px]">
                      · {chapter.title}
                    </span>
                  </div>

                  <div className="text-xs sm:text-sm s-text-secondary line-clamp-2">
                    <MathText text={stripPreviewText(question.stem)} />
                  </div>

                  {note && (
                    <div className="rounded-lg border s-inset px-3 py-2 text-xs s-text-primary flex items-start gap-1.5">
                      <FileText className="w-3.5 h-3.5 shrink-0 mt-0.5 s-text-muted" />
                      <span>{note}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {bookmarked && (
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(question.id)}
                      className="px-2.5 py-1.5 rounded-xl border s-btn-ghost text-xs cursor-pointer"
                    >
                      Unstar
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenPyq(chapter.id, question.id, phase)}
                    className="px-3.5 py-1.5 rounded-xl s-btn-primary text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Re-Drill</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="grid sm:grid-cols-2 gap-3.5">
          {arsenalCards.map((card) => (
            <article
              key={card.id}
              className="rounded-2xl border s-surface p-4 space-y-2.5 min-w-0 overflow-x-clip"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full border s-pill-formula text-[11px] font-bold">
                  <MathText text={card.badge} />
                </span>
                <span className="text-[11px] s-text-muted truncate max-w-[200px]">
                  {card.trackShort} · <MathText text={card.chapterTitle} />
                </span>
              </div>

              <div className="text-xs s-text-secondary">
                <strong className="s-text-primary">When you spot: </strong>
                <MathText text={card.whenYouSpot} />
              </div>

              <div className="rounded-xl border s-inset px-3 py-2.5 overflow-x-auto">
                <MathText text={`$$${card.directWeaponLatex}$$`} />
              </div>

              <div className="text-xs s-text-primary leading-relaxed">
                <MathText text={card.instantRule} />
              </div>

              <div className="text-[11px] leading-relaxed" style={{ color: 'var(--bad-text)' }}>
                <strong>One Fatal Trap: </strong>
                <MathText text={card.oneFatalTrap} />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
