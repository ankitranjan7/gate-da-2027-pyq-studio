import React, { useMemo, useState } from 'react'
import type { ChapterData, PracticeQuestion, UserProgressState } from '../types/curriculum'
import { SUBJECT_TRACKS, type SubjectTrackId } from '../data/subjectTracks'
import {
  extractQuestionYear,
  getTodayDateKey,
  stripPreviewText,
  type PyqHeadingEntry,
} from '../utils/pyqCatalog'
import { MathText } from './MathText'
import {
  Play,
  CheckCircle2,
  XCircle,
  Circle,
  Bookmark,
  Search,
  Sparkles,
  Flame,
  Filter,
  ChevronRight,
  Award,
} from 'lucide-react'

export type SheetFilterMode =
  | 'all'
  | 'unsolved'
  | 'missed'
  | 'bookmarked'
  | '2024'
  | '2025'
  | '2026'

export interface PyqMasterSheetProps {
  phase: 1 | 2
  onChangePhase: (phase: 1 | 2) => void
  selectedSubject: SubjectTrackId | 'all'
  onChangeSubject: (subject: SubjectTrackId | 'all') => void
  phase1Entries: PyqHeadingEntry[]
  phase2Entries: PyqHeadingEntry[]
  totals: {
    phase1PyqCount: number
    phase2AnchorCount: number
    totalConceptCount: number
    sleepingGiantConceptCount: number
    phase1HeadingCount: number
    phase2HeadingCount: number
  }
  progress: UserProgressState
  onOpenPyq: (chapterId: string, questionId: string, phase: 1 | 2) => void
  onToggleConcept: (conceptId: string) => void
  resumeTarget: {
    chapterId: string
    questionId: string
    phase: 1 | 2
    label: string
    chapterTitle: string
  } | null
}

export const PyqMasterSheet: React.FC<PyqMasterSheetProps> = ({
  phase,
  onChangePhase,
  selectedSubject,
  onChangeSubject,
  phase1Entries,
  phase2Entries,
  totals,
  progress,
  onOpenPyq,
  onToggleConcept,
  resumeTarget,
}) => {
  const [filterMode, setFilterMode] = useState<SheetFilterMode>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const activeEntries = phase === 1 ? phase1Entries : phase2Entries

  // Compute global Phase 1 + concept stats
  const stats = useMemo(() => {
    const p1Questions = phase1Entries.flatMap((e) => e.anchorQuestions)
    const p1Solved = p1Questions.filter(
      (q) => progress.questionAttempts[q.id]?.correct
    ).length
    const p1Attempted = p1Questions.filter((q) => Boolean(progress.questionAttempts[q.id])).length
    const accuracy = p1Attempted > 0 ? Math.round((p1Solved / p1Attempted) * 100) : null

    const allConceptIds = new Set<string>()
    for (const e of [...phase1Entries, ...phase2Entries]) {
      for (const c of e.chapter.concepts) allConceptIds.add(c.id)
    }
    let conceptsMastered = 0
    for (const cid of allConceptIds) {
      if (progress.completedConcepts[cid]) conceptsMastered++
    }

    const today = progress.dailyLog?.[getTodayDateKey()]
    const todaySolved = today?.pyqsSolved ?? 0

    return {
      p1Solved,
      p1Total: totals.phase1PyqCount,
      conceptsMastered,
      totalConcepts: allConceptIds.size || totals.totalConceptCount,
      accuracy,
      todaySolved,
    }
  }, [phase1Entries, phase2Entries, progress, totals])

  // Per-subject counts for active phase
  const subjectCounts = useMemo(() => {
    const map: Record<string, { total: number; solved: number }> = {}
    for (const entry of activeEntries) {
      const id = entry.track.id
      if (!map[id]) map[id] = { total: 0, solved: 0 }
      map[id].total += entry.anchorQuestions.length
      map[id].solved += entry.anchorQuestions.filter(
        (q) => progress.questionAttempts[q.id]?.correct
      ).length
    }
    return map
  }, [activeEntries, progress.questionAttempts])

  // Filtered entries & questions
  const filteredEntries = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase()

    const matchQuestion = (q: PracticeQuestion, chapter: ChapterData) => {
      const attempt = progress.questionAttempts[q.id]
      if (filterMode === 'unsolved' && attempt?.correct) return false
      if (filterMode === 'missed' && (!attempt || attempt.correct)) return false
      if (filterMode === 'bookmarked' && !progress.bookmarkedQuestions[q.id]) return false
      if (filterMode === '2024' || filterMode === '2025' || filterMode === '2026') {
        const yr = extractQuestionYear(q)
        if (String(yr) !== filterMode) return false
      }
      if (qLower) {
        const haystack = `${q.sourceLabel} ${q.stem} ${chapter.title} ${chapter.syllabusMapping.join(' ')} ${chapter.concepts.map((c) => c.title).join(' ')}`.toLowerCase()
        if (!haystack.includes(qLower)) return false
      }
      return true
    }

    return activeEntries
      .filter((entry) => selectedSubject === 'all' || entry.track.id === selectedSubject)
      .map((entry) => ({
        entry,
        questions: entry.anchorQuestions.filter((q) => matchQuestion(q, entry.chapter)),
      }))
      .filter((item) => item.questions.length > 0)
  }, [activeEntries, selectedSubject, filterMode, searchQuery, progress])

  const visibleQuestionCount = useMemo(
    () => filteredEntries.reduce((sum, item) => sum + item.questions.length, 0),
    [filteredEntries]
  )

  return (
    <div className="max-w-5xl mx-auto space-y-5 min-w-0">
      {/* Live Scoreboard + Resume Strip */}
      <section className="rounded-2xl border s-surface s-rail-accent p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 flex-1 min-w-0">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider s-text-muted">
              PYQs Solved
            </div>
            <div className="text-lg sm:text-xl font-bold font-mono s-text-primary tabular-nums mt-0.5">
              {stats.p1Solved}
              <span className="text-xs font-normal s-text-muted"> / {stats.p1Total}</span>
            </div>
          </div>

          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider s-text-muted">
              Concepts Mastered
            </div>
            <div className="text-lg sm:text-xl font-bold font-mono s-text-primary tabular-nums mt-0.5">
              {stats.conceptsMastered}
              <span className="text-xs font-normal s-text-muted"> / {stats.totalConcepts}</span>
            </div>
          </div>

          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider s-text-muted">
              Accuracy
            </div>
            <div
              className="text-lg sm:text-xl font-bold font-mono tabular-nums mt-0.5"
              style={{
                color:
                  stats.accuracy === null
                    ? 'var(--text-primary)'
                    : stats.accuracy >= 80
                      ? 'var(--ok-text)'
                      : 'var(--formula-text)',
              }}
            >
              {stats.accuracy === null ? '—' : `${stats.accuracy}%`}
            </div>
          </div>

          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider s-text-muted">
              Today&apos;s Score
            </div>
            <div className="text-lg sm:text-xl font-bold font-mono s-text-primary tabular-nums mt-0.5 flex items-center gap-1.5">
              <Flame className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <span>{stats.todaySolved}</span>
              <span className="text-xs font-normal s-text-muted">PYQs</span>
            </div>
          </div>
        </div>

        {resumeTarget && (
          <button
            type="button"
            onClick={() =>
              onOpenPyq(resumeTarget.chapterId, resumeTarget.questionId, resumeTarget.phase)
            }
            className="w-full lg:w-auto justify-center px-4 py-2.5 rounded-xl s-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition shrink-0"
          >
            <Play className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate max-w-[260px]">
              {progress.lastVisitedPyqId ? `Resume ${resumeTarget.label}` : 'Start First PYQ'} →
            </span>
          </button>
        )}
      </section>

      {/* 2-Phase Switcher + Search */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="inline-flex flex-wrap p-1 rounded-xl border s-surface gap-1">
          <button
            type="button"
            onClick={() => {
              onChangePhase(1)
              onChangeSubject('all')
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
              phase === 1 ? 's-btn-primary' : 's-text-secondary hover:s-text-primary'
            }`}
          >
            Phase 1 · PYQ-Backed Core ({totals.phase1PyqCount} PYQs · {totals.phase1HeadingCount}{' '}
            Topics)
          </button>
          <button
            type="button"
            onClick={() => {
              onChangePhase(2)
              onChangeSubject('all')
              if (filterMode === '2024' || filterMode === '2025' || filterMode === '2026') {
                setFilterMode('all')
              }
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition inline-flex items-center gap-1.5 ${
              phase === 2 ? 's-btn-primary' : 's-text-secondary hover:s-text-primary'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              Phase 2 · Sleeping Giants ({totals.sleepingGiantConceptCount} Unasked Concepts)
            </span>
          </button>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 s-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search PYQ, topic, or Q#..."
            className="w-full pl-8 pr-3 py-2 rounded-xl border s-input text-xs"
          />
        </div>
      </section>

      {/* Phase Contextual Note */}
      {phase === 2 && (
        <div className="rounded-xl border s-pill-formula px-4 py-3 text-xs leading-relaxed">
          <strong>Phase 2 — Unasked &amp; Under-Asked Syllabus (&ldquo;Sleeping Giants&rdquo;):</strong>{' '}
          These {totals.sleepingGiantConceptCount} official syllabus blocks were barely touched in
          GATE DA 2024–2026 (like Hypothesis Testing, z/t/χ²-tests, Dijkstra, MST, Heaps, and SQL
          3VL). Each heading is still anchored by exam-grade questions so you never read theory
          passively.
        </div>
      )}

      {/* Filter Row + 8-Subject Jump Strip */}
      <section className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider s-text-muted mr-1">
              <Filter className="w-3 h-3" /> Filter:
            </span>
            {(
              [
                ['all', 'All'],
                ['unsolved', 'Unsolved'],
                ['missed', 'Missed'],
                ['bookmarked', 'Bookmarked'],
                ...(phase === 1
                  ? ([
                      ['2024', '2024'],
                      ['2025', '2025'],
                      ['2026', '2026'],
                    ] as const)
                  : []),
              ] as Array<[SheetFilterMode, string]>
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilterMode(mode)}
                className={`px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer transition ${
                  filterMode === mode ? 's-pill-accent font-semibold' : 's-pill-neutral'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <span className="text-[11px] font-mono s-text-muted">
            Showing {visibleQuestionCount} question{visibleQuestionCount === 1 ? '' : 's'} across{' '}
            {filteredEntries.length} topic{filteredEntries.length === 1 ? '' : 's'}
          </span>
        </div>

        {/* 8-Subject Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => onChangeSubject('all')}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold shrink-0 cursor-pointer transition ${
              selectedSubject === 'all' ? 's-pill-accent' : 's-pill-neutral'
            }`}
          >
            All Subjects
          </button>
          {SUBJECT_TRACKS.map((track) => {
            const counts = subjectCounts[track.id]
            if (!counts || counts.total === 0) return null
            const active = selectedSubject === track.id
            const done = counts.solved === counts.total
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onChangeSubject(track.id)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-medium shrink-0 cursor-pointer transition inline-flex items-center gap-1.5 ${
                  active ? 's-pill-accent font-semibold' : 's-pill-neutral'
                }`}
              >
                <span>
                  {track.order}. {track.shortTitle}
                </span>
                <span
                  className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor: done ? 'var(--ok-soft)' : 'var(--bg-inset)',
                    color: done ? 'var(--ok-text)' : 'var(--text-muted)',
                  }}
                >
                  {counts.solved}/{counts.total}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Master Syllabus-Grouped PYQ Sheet */}
      {filteredEntries.length === 0 ? (
        <div className="rounded-2xl border s-surface p-8 text-center space-y-2">
          <div className="text-sm font-semibold s-text-primary">
            No matching questions for this filter.
          </div>
          <p className="text-xs s-text-muted">
            Clear your search or switch back to &ldquo;All&rdquo; to see the full sheet.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterMode('all')
              onChangeSubject('all')
              setSearchQuery('')
            }}
            className="mt-2 px-3.5 py-1.5 rounded-xl border s-btn-ghost text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <section className="space-y-4">
          {filteredEntries.map(({ entry, questions }) => {
            const { chapter, track, trackChapterNumber } = entry
            const totalAnchorSolved = entry.anchorQuestions.filter(
              (q) => progress.questionAttempts[q.id]?.correct
            ).length
            const totalAnchorCount = entry.anchorQuestions.length

            const relevantConcepts =
              phase === 2 && entry.sleepingGiantConcepts.length > 0
                ? entry.sleepingGiantConcepts
                : chapter.concepts
            const masteredConceptsCount = relevantConcepts.filter(
              (c) => progress.completedConcepts[c.id]
            ).length
            const allMastered =
              totalAnchorSolved === totalAnchorCount &&
              masteredConceptsCount === relevantConcepts.length &&
              totalAnchorCount > 0

            return (
              <article
                key={`${phase}-${chapter.id}`}
                className="rounded-2xl border s-surface overflow-hidden min-w-0"
              >
                {/* Syllabus Heading Header */}
                <div className="px-4 sm:px-5 py-3.5 border-b s-border flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span
                        className="font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {track.order}. {track.shortTitle} · Ch.{trackChapterNumber}
                      </span>
                      {phase === 2 && (
                        <span className="px-2 py-0.5 rounded-full border s-pill-formula font-semibold">
                          Sleeping Giant
                        </span>
                      )}
                    </div>
                    <h2 className="text-sm sm:text-base font-bold s-text-primary leading-snug">
                      <MathText text={chapter.title} />
                    </h2>
                    {chapter.syllabusMapping.length > 0 && (
                      <div className="text-xs s-text-muted line-clamp-1">
                        <MathText text={chapter.syllabusMapping.join(' · ')} />
                      </div>
                    )}
                  </div>

                  {/* Dual Mastery Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <span
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-semibold ${
                        totalAnchorSolved === totalAnchorCount ? 's-pill-ok' : 's-pill-neutral'
                      }`}
                    >
                      {phase === 1 ? 'PYQs' : 'Anchors'} {totalAnchorSolved}/{totalAnchorCount}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-semibold ${
                        masteredConceptsCount === relevantConcepts.length
                          ? 's-pill-ok'
                          : 's-pill-neutral'
                      }`}
                    >
                      Concepts {masteredConceptsCount}/{relevantConcepts.length}
                    </span>
                    {allMastered && (
                      <span className="px-2.5 py-1 rounded-lg border s-pill-ok text-[11px] font-semibold inline-flex items-center gap-1">
                        <Award className="w-3 h-3" /> Mastered
                      </span>
                    )}
                  </div>
                </div>

                {/* Clickable PYQ Rows directly underneath Syllabus Heading */}
                <div className="divide-y s-divide">
                  {questions.map((q) => {
                    const attempt = progress.questionAttempts[q.id]
                    const status: 'solved' | 'missed' | 'unseen' = attempt
                      ? attempt.correct
                        ? 'solved'
                        : 'missed'
                      : 'unseen'
                    const isBookmarked = Boolean(progress.bookmarkedQuestions[q.id])
                    const isLastVisited = progress.lastVisitedPyqId === q.id
                    const preview = stripPreviewText(q.stem)

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => onOpenPyq(chapter.id, q.id, phase)}
                        className="w-full text-left px-4 sm:px-5 py-3 flex items-center justify-between gap-3 transition cursor-pointer hover:bg-[var(--bg-hover)]"
                        style={
                          isLastVisited
                            ? { backgroundColor: 'var(--accent-soft)' }
                            : undefined
                        }
                      >
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <span className="mt-0.5 shrink-0">
                            {status === 'solved' ? (
                              <CheckCircle2
                                className="w-4 h-4"
                                style={{ color: 'var(--ok)' }}
                              />
                            ) : status === 'missed' ? (
                              <XCircle className="w-4 h-4" style={{ color: 'var(--bad)' }} />
                            ) : (
                              <Circle className="w-4 h-4 s-text-muted" />
                            )}
                          </span>

                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-mono font-semibold s-text-primary">
                                {q.sourceLabel}
                              </span>
                              <span className="px-1.5 py-0.5 rounded border s-pill-neutral text-[10px] font-mono">
                                {q.marks}M · {q.type}
                              </span>
                              {isBookmarked && (
                                <span className="px-1.5 py-0.5 rounded border s-pill-formula text-[10px] font-semibold inline-flex items-center gap-0.5">
                                  <Bookmark className="w-2.5 h-2.5" /> Vault
                                </span>
                              )}
                              {isLastVisited && (
                                <span className="px-1.5 py-0.5 rounded border s-pill-accent text-[10px] font-semibold">
                                  Last Active
                                </span>
                              )}
                            </div>

                            <div className="text-xs s-text-secondary line-clamp-2 sm:line-clamp-1">
                              <MathText text={preview} />
                            </div>
                          </div>
                        </div>

                        <span
                          className="text-xs font-semibold shrink-0 inline-flex items-center gap-0.5"
                          style={{ color: 'var(--accent-text)' }}
                        >
                          <span className="hidden sm:inline">
                            {status === 'unseen' ? 'Solve First' : 'Open'}
                          </span>
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Surrounding Concept Neighborhood Strip */}
                <div className="px-4 sm:px-5 py-2.5 s-inset border-t s-border flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold s-text-muted mr-1">
                    {phase === 2 ? 'Sleeping Giant Concepts:' : 'Surrounding Concepts:'}
                  </span>
                  {chapter.concepts.map((concept) => {
                    const done = Boolean(progress.completedConcepts[concept.id])
                    const isSg = concept.priority === 'sleeping-giant'
                    return (
                      <button
                        key={concept.id}
                        type="button"
                        onClick={() => onToggleConcept(concept.id)}
                        title="Click to check/uncheck concept mastery"
                        className={`px-2.5 py-1 rounded-full border text-[11px] font-medium cursor-pointer transition inline-flex items-center gap-1 max-w-full ${
                          done
                            ? 's-pill-ok'
                            : isSg && phase === 2
                              ? 's-pill-formula'
                              : 's-pill-neutral'
                        }`}
                      >
                        <span>{done ? '✓' : '○'}</span>
                        <span className="truncate max-w-[230px] sm:max-w-[280px]">
                          <MathText text={concept.title} />
                        </span>
                      </button>
                    )
                  })}
                </div>
              </article>
            )
          })}
        </section>
      )}
    </div>
  )
}
