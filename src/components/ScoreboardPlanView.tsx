import React, { useEffect, useMemo, useState } from 'react'
import type { UserProgressState } from '../types/curriculum'
import { SUBJECT_TRACKS, type SubjectTrackId } from '../data/subjectTracks'
import { getTodayDateKey, type PyqHeadingEntry } from '../utils/pyqCatalog'
import {
  Play,
  Pause,
  RotateCcw,
  Dumbbell,
  Flame,
  CheckCircle2,
  Circle,
  FileText,
  Sparkles,
  Target,
  ArrowRight,
  Clock,
} from 'lucide-react'

export interface ScoreboardPlanViewProps {
  phase1Entries: PyqHeadingEntry[]
  phase2Entries: PyqHeadingEntry[]
  progress: UserProgressState
  onCompleteSprint: () => void
  onToggleGymDay: () => void
  onToggleDailyCheck: (checkId: string) => void
  onJumpToSheet: (phase: 1 | 2, subjectId?: SubjectTrackId) => void
}

const DAILY_ROUTINE_STEPS = [
  {
    id: 'block1',
    title: 'Block 1 — Zero-Screen Morning (First 4 Hours)',
    detail: 'Water & sunlight → 2 focused sprints of Cold PYQs → Concept Fix (no phone/feeds beforehand).',
  },
  {
    id: 'block2',
    title: 'Block 2 — Post-Breakfast Neighborhood Mastery',
    detail: '2 sprints finishing the surrounding concept cluster + 2–3 twisted variations to lock the "last 20%".',
  },
  {
    id: 'gym',
    title: 'Physical Discharge — Heavy Gym Reset (4×/week)',
    detail: 'Mandatory syllabus block to calm nervous system, sustain deep sleep, and maintain sharp focus.',
  },
  {
    id: 'evening',
    title: 'Light Evening Vault Revision → Guilt-Free Rest',
    detail: 'Re-drill missed PYQs from the Error Vault, verbalize tricky derivations out loud, then shut down cleanly.',
  },
]

const WEEK_ALLOCATION: Array<{
  weeks: string
  phase: 1 | 2 | 3
  title: string
  trackIds: SubjectTrackId[]
  summary: string
}> = [
  {
    weeks: 'Weeks 1–2',
    phase: 1,
    title: 'Calculus + Probability & Statistics (PYQ Core)',
    trackIds: ['calc', 'prob'],
    summary: 'Build the mathematical engine first: limits, optimization, Bayes, distributions, expectation & CLT.',
  },
  {
    weeks: 'Weeks 3–4',
    phase: 1,
    title: 'Linear Algebra + Python, DSA & Graphs (PYQ Core)',
    trackIds: ['la', 'dsa'],
    summary: 'Highest repeat rate in GATE DA: eigenvalues, SVD, projections, Python execution/closures, recursion, sorting & BFS/DFS.',
  },
  {
    weeks: 'Weeks 5–6',
    phase: 1,
    title: 'AI Search/Logic + DBMS/DW + Machine Learning + GA',
    trackIds: ['ai', 'dbms', 'ml', 'ga'],
    summary: 'Complete all remaining real 2024–2026 PYQs (A*, Alpha-Beta, SQL/BCNF, OLS/Ridge/SVM/PCA/MLP, GA) to lock ~85% exam weight.',
  },
  {
    weeks: 'Weeks 7–8',
    phase: 2,
    title: 'Phase 2 — Unasked Syllabus ("Sleeping Giants") Sweep',
    trackIds: [],
    summary: 'Hypothesis Testing (z, t, χ², p-value, CI), Dijkstra negative-edge traps, MST Cut Property, Heaps, Mergesort inversions, SQL 3VL.',
  },
  {
    weeks: 'Weeks 9–10',
    phase: 3,
    title: 'Phase 3 — Full 3-Hr CBT Mocks & Error Vault Surgery',
    trackIds: [],
    summary: 'Full timed 2024/2025/2026 papers + mock tests, fixing only recurring "last 20%" precision leaks & NAT speed.',
  },
]

export const ScoreboardPlanView: React.FC<ScoreboardPlanViewProps> = ({
  phase1Entries,
  phase2Entries,
  progress,
  onCompleteSprint,
  onToggleGymDay,
  onToggleDailyCheck,
  onJumpToSheet,
}) => {
  const [presetMins, setPresetMins] = useState<number>(35)
  const [remainingSec, setRemainingSec] = useState<number>(35 * 60)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setRunning(false)
          onCompleteSprint()
          return presetMins * 60
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [running, presetMins, onCompleteSprint])

  const selectPreset = (mins: number) => {
    setRunning(false)
    setPresetMins(mins)
    setRemainingSec(mins * 60)
  }

  const fmtTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0')
    const s = String(sec % 60).padStart(2, '0')
    return `${m}:${s}`
  }

  const todayKey = getTodayDateKey()
  const todayLog = progress.dailyLog?.[todayKey] || {
    pyqsSolved: 0,
    pyqsAttempted: 0,
    conceptsMastered: 0,
    sprintsCompleted: 0,
    gymDay: true,
    checklist: {},
  }

  const todayAccuracy =
    todayLog.pyqsAttempted > 0
      ? Math.round((todayLog.pyqsSolved / todayLog.pyqsAttempted) * 100)
      : null

  const trackProgress = useMemo(() => {
    const map: Record<string, { solved: number; total: number }> = {}
    for (const e of phase1Entries) {
      const id = e.track.id
      if (!map[id]) map[id] = { solved: 0, total: 0 }
      map[id].total += e.anchorQuestions.length
      map[id].solved += e.anchorQuestions.filter(
        (q) => progress.questionAttempts[q.id]?.correct
      ).length
    }
    return map
  }, [phase1Entries, progress.questionAttempts])

  const phase2Stats = useMemo(() => {
    const qs = phase2Entries.flatMap((e) => e.anchorQuestions)
    const solved = qs.filter((q) => progress.questionAttempts[q.id]?.correct).length
    const sgConcepts = phase2Entries.flatMap((e) => e.sleepingGiantConcepts)
    const uniqueSg = Array.from(new Map(sgConcepts.map((c) => [c.id, c])).values())
    const doneSg = uniqueSg.filter((c) => progress.completedConcepts[c.id]).length
    return { solved, total: qs.length, doneSg, totalSg: uniqueSg.length }
  }, [phase2Entries, progress])

  return (
    <div className="max-w-5xl mx-auto space-y-6 min-w-0">
      {/* Row 1: Sprint Timer + Today's Scoreboard */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Focused Sprint Timer */}
        <section className="rounded-2xl border s-surface p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-bold s-text-primary flex items-center gap-2">
                <Clock className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                <span>Focused Study Sprint</span>
              </h2>
              <p className="text-xs s-text-muted mt-0.5">
                Progressive 25–45 min sprints · Phone in another room · Beat start friction with 1
                PYQ
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleGymDay}
              className={`px-2.5 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0 ${
                todayLog.gymDay !== false ? 's-pill-ok' : 's-pill-neutral'
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5" />
              <span>{todayLog.gymDay !== false ? 'Gym Day' : 'Rest Day'}</span>
            </button>
          </div>

          <div className="rounded-xl border s-inset py-5 px-4 text-center space-y-1">
            <div className="text-4xl sm:text-5xl font-mono font-bold tabular-nums s-text-primary">
              {fmtTimer(remainingSec)}
            </div>
            <div className="text-xs s-text-muted">
              Sprints completed today:{' '}
              <span className="font-mono font-bold s-text-primary">
                {todayLog.sprintsCompleted}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {[25, 35, 45].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => selectPreset(m)}
                  className={`px-2.5 py-1.5 rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
                    presetMins === m ? 's-pill-accent' : 's-pill-neutral'
                  }`}
                >
                  {m}m
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="px-4 py-2 rounded-xl s-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{running ? 'Pause' : 'Start Sprint'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false)
                  setRemainingSec(presetMins * 60)
                }}
                title="Reset timer"
                className="p-2 rounded-xl border s-btn-ghost cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Today's Execution Scoreboard + Morning-First Flow */}
        <section className="rounded-2xl border s-surface p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold s-text-primary flex items-center gap-2">
              <Flame className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>Today&apos;s Scoreboard</span>
            </h2>
            <span className="text-xs font-mono s-text-muted">{todayKey}</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl border s-inset p-3">
              <div className="text-xl font-mono font-bold s-text-primary tabular-nums">
                {todayLog.pyqsSolved}
              </div>
              <div className="text-[11px] s-text-muted">PYQs Solved</div>
            </div>
            <div className="rounded-xl border s-inset p-3">
              <div className="text-xl font-mono font-bold s-text-primary tabular-nums">
                {todayLog.conceptsMastered}
              </div>
              <div className="text-[11px] s-text-muted">Concepts Done</div>
            </div>
            <div className="rounded-xl border s-inset p-3">
              <div
                className="text-xl font-mono font-bold tabular-nums"
                style={{
                  color:
                    todayAccuracy === null
                      ? 'var(--text-primary)'
                      : todayAccuracy >= 80
                        ? 'var(--ok-text)'
                        : 'var(--formula-text)',
                }}
              >
                {todayAccuracy === null ? '—' : `${todayAccuracy}%`}
              </div>
              <div className="text-[11px] s-text-muted">Accuracy</div>
            </div>
          </div>

          <div className="space-y-1.5">
            {DAILY_ROUTINE_STEPS.map((step) => {
              const checked = Boolean(todayLog.checklist?.[step.id])
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onToggleDailyCheck(step.id)}
                  className="w-full text-left p-2.5 rounded-xl border s-inset hover:bg-[var(--bg-hover)] flex items-start gap-2.5 cursor-pointer transition"
                >
                  <span className="mt-0.5 shrink-0">
                    {checked ? (
                      <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--ok)' }} />
                    ) : (
                      <Circle className="w-4 h-4 s-text-muted" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-xs font-semibold ${
                        checked ? 'line-through s-text-muted' : 's-text-primary'
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="text-[11px] s-text-muted leading-snug">{step.detail}</div>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      </div>

      {/* Row 2: 10-Week 3-Phase Roadmap */}
      <section className="rounded-2xl border s-surface p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold s-text-primary flex items-center gap-2">
              <Target className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>10-Week GATE DA 2027 Execution Plan</span>
            </h2>
            <p className="text-xs s-text-muted mt-0.5">
              Phase 1: PYQ-Backed Core (Weeks 1–6) → Phase 2: Sleeping Giants (Weeks 7–8) → Phase 3:
              Full Mocks (Weeks 9–10)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              ['Syllabus PDF', './pdfs/syllabus.pdf'],
              ['2024 Paper', './pdfs/2024_DA.pdf'],
              ['2025 Paper', './pdfs/2025_DA.pdf'],
              ['2026 Paper', './pdfs/2026_DA.pdf'],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-lg border s-btn-ghost text-[11px] font-semibold inline-flex items-center gap-1"
              >
                <FileText className="w-3 h-3" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {WEEK_ALLOCATION.map((block) => (
            <div key={block.weeks} className="rounded-xl border s-inset p-4 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-full border text-[11px] font-bold ${
                        block.phase === 1
                          ? 's-pill-accent'
                          : block.phase === 2
                            ? 's-pill-formula'
                            : 's-pill-ok'
                      }`}
                    >
                      {block.weeks}
                    </span>
                    <h3 className="text-sm font-bold s-text-primary">{block.title}</h3>
                  </div>
                  <p className="text-xs s-text-secondary">{block.summary}</p>
                </div>

                {block.phase === 2 && (
                  <button
                    type="button"
                    onClick={() => onJumpToSheet(2)}
                    className="px-3 py-1.5 rounded-lg border s-pill-formula text-xs font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      Open Phase 2 ({phase2Stats.doneSg}/{phase2Stats.totalSg} Concepts) →
                    </span>
                  </button>
                )}
              </div>

              {block.trackIds.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {block.trackIds.map((tid) => {
                    const track = SUBJECT_TRACKS.find((t) => t.id === tid)
                    if (!track) return null
                    const tp = trackProgress[tid] || { solved: 0, total: 0 }
                    const pct = tp.total > 0 ? Math.round((tp.solved / tp.total) * 100) : 0
                    return (
                      <button
                        key={tid}
                        type="button"
                        onClick={() => onJumpToSheet(1, tid)}
                        className="text-left p-3 rounded-xl border s-surface hover:bg-[var(--bg-hover)] space-y-2 cursor-pointer transition"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold s-text-primary truncate">
                            {track.order}. {track.shortTitle}
                          </span>
                          <ArrowRight className="w-3 h-3 s-text-muted shrink-0" />
                        </div>
                        <div className="h-1.5 rounded-full overflow-hidden s-inset">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: pct === 100 ? 'var(--ok)' : 'var(--accent)',
                            }}
                          />
                        </div>
                        <div className="text-[11px] font-mono s-text-muted">
                          {tp.solved} / {tp.total} PYQs ({pct}%)
                        </div>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
