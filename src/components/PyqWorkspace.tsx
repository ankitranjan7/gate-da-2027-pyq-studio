import React, { useEffect, useState } from 'react'
import type {
  ChapterData,
  PracticeQuestion,
  UserProgressState,
} from '../types/curriculum'
import type { SubjectTrackMeta } from '../data/subjectTracks'
import {
  getLeanGuideForQuestion,
  getLeanPrereqNode,
  type LeanPrereqNode,
} from '../data/leanGuide'
import { MathText } from './MathText'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Clock,
  FileText,
  SearchCheck,
  BookOpenCheck,
  Layers,
  ChevronRight,
  Target,
  Zap,
  X,
} from 'lucide-react'

export interface PyqWorkspaceProps {
  chapter: ChapterData
  track: SubjectTrackMeta
  trackChapterNumber: number
  phase: 1 | 2
  question: PracticeQuestion
  topicQuestions: PracticeQuestion[]
  progress: UserProgressState
  onBack: () => void
  onSelectQuestion: (chapterId: string, questionId: string, phase: 1 | 2) => void
  onNextUnsolved?: () => void
  onRecordAttempt: (questionId: string, correct: boolean, userAnswer: string) => void
  onToggleBookmark: (questionId: string) => void
  onSaveNote: (questionId: string, note: string) => void
}

export const PyqWorkspace: React.FC<PyqWorkspaceProps> = ({
  chapter,
  track,
  trackChapterNumber,
  phase,
  question,
  topicQuestions,
  progress,
  onBack,
  onSelectQuestion,
  onNextUnsolved,
  onRecordAttempt,
  onToggleBookmark,
  onSaveNote,
}) => {
  const existingAttempt = progress.questionAttempts[question.id]
  const isBookmarked = Boolean(progress.bookmarkedQuestions[question.id])
  const savedNote = progress.questionNotes[question.id] || ''
  const leanGuide = getLeanGuideForQuestion(question.id)

  const [selectedOptions, setSelectedOptions] = useState<Array<'A' | 'B' | 'C' | 'D'>>([])
  const [natInput, setNatInput] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [solutionOpen, setSolutionOpen] = useState<boolean>(Boolean(existingAttempt))
  const [checkedReqs, setCheckedReqs] = useState<Record<string, boolean>>({})
  const [prereqStack, setPrereqStack] = useState<string[]>([])
  const [showNoteBox, setShowNoteBox] = useState(Boolean(savedNote))
  const [noteDraft, setNoteDraft] = useState(savedNote)
  const [elapsedSec, setElapsedSec] = useState(0)

  const currentPrereqId = prereqStack.length > 0 ? prereqStack[prereqStack.length - 1] : null
  const currentPrereq: LeanPrereqNode | null = currentPrereqId
    ? getLeanPrereqNode(currentPrereqId) || null
    : null

  // Reset local workspace state whenever active question changes
  useEffect(() => {
    const prev = progress.questionAttempts[question.id]
    setSelectedOptions([])
    setNatInput('')
    setShowHint(false)
    setSolutionOpen(Boolean(prev))
    setCheckedReqs({})
    setPrereqStack([])
    setNoteDraft(progress.questionNotes[question.id] || '')
    setShowNoteBox(Boolean(progress.questionNotes[question.id]))
    setElapsedSec(0)
  }, [question.id])

  // Close recursive unpack modal on Escape
  useEffect(() => {
    if (!currentPrereq) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrereqStack([])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [currentPrereq])

  // Lightweight per-question stopwatch (pauses once solution opens)
  useEffect(() => {
    if (solutionOpen) return
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [solutionOpen, question.id])

  const topicIndex = topicQuestions.findIndex((q) => q.id === question.id)
  const prevTopicQ = topicIndex > 0 ? topicQuestions[topicIndex - 1] : null
  const nextTopicQ =
    topicIndex >= 0 && topicIndex < topicQuestions.length - 1
      ? topicQuestions[topicIndex + 1]
      : null

  const fmtTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0')
    const s = String(sec % 60).padStart(2, '0')
    return `${m}:${s}`
  }

  const toggleOption = (optId: 'A' | 'B' | 'C' | 'D') => {
    if (question.type === 'MCQ') {
      setSelectedOptions([optId])
    } else {
      setSelectedOptions((prev) =>
        prev.includes(optId) ? prev.filter((x) => x !== optId) : [...prev, optId].sort()
      )
    }
  }

  const handleSubmit = () => {
    let isCorrect = false
    let userAnswer = ''

    if (question.type === 'NAT' && question.natAnswer) {
      const num = parseFloat(natInput.trim())
      isCorrect =
        !Number.isNaN(num) &&
        num >= question.natAnswer.min &&
        num <= question.natAnswer.max
      userAnswer = natInput.trim() || '(blank)'
    } else {
      const expected = [...(question.correctOptions || [])].sort().join(',')
      const actual = [...selectedOptions].sort().join(',')
      isCorrect = actual.length > 0 && actual === expected
      userAnswer = actual || '(none)'
    }

    onRecordAttempt(question.id, isCorrect, userAnswer)
    setSolutionOpen(true)
  }

  const handleRevealSolution = () => {
    if (!existingAttempt) {
      onRecordAttempt(question.id, false, 'Revealed solution')
    }
    setSolutionOpen(true)
  }

  const openPrereqRoot = (nodeId: string) => setPrereqStack([nodeId])

  const pushPrereq = (nodeId: string) => {
    setPrereqStack((prev) => {
      const idx = prev.indexOf(nodeId)
      if (idx !== -1) return prev.slice(0, idx + 1)
      return [...prev, nodeId]
    })
  }

  const popPrereq = () => setPrereqStack((prev) => prev.slice(0, -1))
  const jumpPrereqTo = (idx: number) => setPrereqStack((prev) => prev.slice(0, idx + 1))

  const levelBadge = (level: 0 | 1 | 2) => {
    if (level === 0) return { text: 'Level 0 · Rock-Bottom Basic', cls: 's-pill-ok' }
    if (level === 1) return { text: 'Level 1 · Core Building Block', cls: 's-pill-formula' }
    return { text: 'Level 2 · Derived Tool', cls: 's-pill-accent' }
  }

  const canSubmit =
    question.type === 'NAT' ? natInput.trim().length > 0 : selectedOptions.length > 0

  return (
    <div className="max-w-4xl mx-auto space-y-5 min-w-0">
      {/* Top Breadcrumb & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="px-3 py-1.5 rounded-xl border s-btn-ghost text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>PYQ Sheet</span>
        </button>

        <div className="text-xs s-text-muted truncate max-w-full sm:max-w-md">
          <span className="font-semibold" style={{ color: 'var(--accent-text)' }}>
            {track.order}. {track.shortTitle} · Ch.{trackChapterNumber}
          </span>
          <span>
            {' '}
            · <MathText text={chapter.title} />
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="px-2.5 py-1.5 rounded-xl border s-pill-neutral font-mono text-[11px] inline-flex items-center gap-1 tabular-nums">
            <Clock className="w-3 h-3" />
            {fmtTimer(elapsedSec)}
          </span>
          <button
            type="button"
            onClick={() => onToggleBookmark(question.id)}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition ${
              isBookmarked ? 's-pill-formula' : 's-btn-ghost'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isBookmarked ? 'In Vault' : 'Vault'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowNoteBox((s) => !s)}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition ${
              savedNote ? 's-pill-accent' : 's-btn-ghost'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Note</span>
          </button>
        </div>
      </div>

      {/* Optional Personal Note Box */}
      {showNoteBox && (
        <div className="rounded-xl border s-surface p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold s-text-primary">
              Personal Takeaway / Mistake Note (Synced across devices)
            </span>
            <button
              type="button"
              onClick={() => onSaveNote(question.id, noteDraft)}
              className="px-2.5 py-1 rounded-lg s-btn-primary text-[11px] font-semibold cursor-pointer"
            >
              Save Note
            </button>
          </div>
          <textarea
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            onBlur={() => onSaveNote(question.id, noteDraft)}
            rows={2}
            placeholder="Write the exact mistake or mental cue you want to remember next time..."
            className="w-full rounded-lg border s-input p-2.5 text-xs resize-y"
          />
        </div>
      )}

      {/* =====================================================================
          BLOCK 1: THE QUESTION (CBT ATTEMPT)
         ===================================================================== */}
      <section className="rounded-2xl border s-surface p-4 sm:p-6 space-y-4 min-w-0 overflow-x-clip">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b s-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full border s-pill-accent text-[11px] font-bold uppercase tracking-wider">
              1 · The Question
            </span>
            <span className="text-xs font-mono font-bold s-text-primary">
              {question.sourceLabel}
            </span>
            <span className="px-2 py-0.5 rounded-md border s-pill-neutral text-[11px] font-mono">
              {question.marks} Mark{question.marks > 1 ? 's' : ''} · {question.type}
            </span>
            {topicQuestions.length > 1 && (
              <span className="text-[11px] font-mono s-text-muted">
                ({topicIndex + 1} / {topicQuestions.length} in topic)
              </span>
            )}
          </div>

          {existingAttempt && (
            <span
              className={`px-2.5 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 ${
                existingAttempt.correct ? 's-pill-ok' : 's-pill-bad'
              }`}
            >
              {existingAttempt.correct ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Solved
                </>
              ) : (
                <>
                  <XCircle className="w-3.5 h-3.5" /> Review Solution
                </>
              )}
            </span>
          )}
        </div>

        {/* Question Stem */}
        <div className="text-sm sm:text-[15px] s-text-primary leading-relaxed min-w-0">
          <MathText text={question.stem} />
        </div>

        {/* CBT Input: NAT vs MCQ / MSQ */}
        {question.type === 'NAT' ? (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <label className="text-xs font-semibold s-text-secondary">
              Numeric Answer (NAT):
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={natInput}
              onChange={(e) => setNatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && canSubmit) handleSubmit()
              }}
              placeholder="Enter numeric value..."
              className="px-3.5 py-2 rounded-xl border s-input text-sm font-mono w-48"
            />
            {solutionOpen && question.natAnswer && (
              <span className="px-2.5 py-1 rounded-lg border s-pill-ok text-xs font-mono font-semibold">
                Exact Answer: {question.natAnswer.exactDisplay}
              </span>
            )}
          </div>
        ) : (
          <div className="space-y-2 pt-1">
            <div className="text-[11px] font-medium s-text-muted">
              {question.type === 'MSQ'
                ? 'MSQ — Select ALL correct options:'
                : 'MCQ — Select ONE correct option:'}
            </div>
            {(question.options || []).map((opt) => {
              const isSelected = selectedOptions.includes(opt.id)
              const isCorrectOption = Boolean(question.correctOptions?.includes(opt.id))
              const rowClass = solutionOpen
                ? isCorrectOption
                  ? 's-rail-ok border'
                  : isSelected
                    ? 's-rail-bad border'
                    : 's-inset border s-border'
                : isSelected
                  ? 's-pill-accent border'
                  : 's-inset border s-border hover:bg-[var(--bg-hover)]'

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleOption(opt.id)}
                  className={`w-full text-left p-3 sm:p-3.5 rounded-xl transition cursor-pointer flex items-start gap-3 min-w-0 ${rowClass}`}
                >
                  <span className="px-2 py-0.5 rounded-md border s-pill-neutral font-mono font-bold text-xs shrink-0 mt-0.5">
                    {opt.id}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="text-sm s-text-primary leading-relaxed">
                      <MathText text={opt.text} />
                    </div>
                    {solutionOpen && opt.whyTrueOrFalse && (
                      <div className="text-xs s-text-secondary leading-relaxed pt-1 border-t s-border">
                        <strong
                          style={{
                            color: isCorrectOption ? 'var(--ok-text)' : 'var(--bad-text)',
                          }}
                        >
                          {isCorrectOption ? 'TRUE: ' : 'FALSE: '}
                        </strong>
                        <MathText text={opt.whyTrueOrFalse} />
                      </div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        )}

        {/* Trigger Hint */}
        {showHint && (
          <div className="rounded-xl border s-rail-formula p-3.5 text-xs sm:text-sm s-text-primary leading-relaxed">
            <strong style={{ color: 'var(--formula-text)' }}>Hint: </strong>
            <MathText text={question.triggerHint} />
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className="px-4 py-2 rounded-xl s-btn-primary text-xs sm:text-sm font-semibold cursor-pointer transition disabled:opacity-45 disabled:cursor-not-allowed"
          >
            Check Answer
          </button>

          {!solutionOpen && (
            <button
              type="button"
              onClick={handleRevealSolution}
              className="px-4 py-2 rounded-xl border s-btn-ghost text-xs sm:text-sm font-semibold cursor-pointer transition"
            >
              Reveal Step-by-Step Solution
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="px-3 py-2 rounded-xl text-xs font-medium s-text-secondary hover:s-text-primary inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" style={{ color: 'var(--formula)' }} />
            <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
          </button>
        </div>
      </section>

      {/* =====================================================================
          BLOCK 2 & 3 (LEAN DECODER + EXACT TOOLS WITH RECURSIVE UNPACK)
         ===================================================================== */}
      {leanGuide && (
        <>
          {/* BLOCK 2: DECODE THE QUESTION FIRST */}
          <section className="rounded-2xl border s-surface p-4 sm:p-6 space-y-4 min-w-0 overflow-x-clip">
            <div className="space-y-1 pb-3 border-b s-border">
              <h2
                className="text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: 'var(--formula-text)' }}
              >
                <SearchCheck className="w-4 h-4" />
                <span>2 · First, Decode the Question (Every Symbol &amp; Term in Plain English)</span>
              </h2>
              <p className="text-xs s-text-muted">
                Read the question piece-by-piece first. Click any yellow chip to unpack a term
                recursively down to Level 0 without losing your scroll spot.
              </p>
            </div>

            <div className="space-y-2.5">
              {leanGuide.questionBreakdown.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border s-inset p-3.5 flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-4 min-w-0"
                >
                  <div className="sm:w-52 shrink-0">
                    <span className="inline-block px-2.5 py-1 rounded-lg border s-pill-neutral text-xs font-semibold max-w-full overflow-x-auto">
                      <MathText text={item.piece} />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="text-xs sm:text-sm s-text-primary leading-relaxed">
                      <MathText text={item.meaning} />
                    </div>
                    {item.unpackNodeIds && item.unpackNodeIds.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] s-text-muted">Unpack:</span>
                        {item.unpackNodeIds.map((nid) => {
                          const node = getLeanPrereqNode(nid)
                          if (!node) return null
                          return (
                            <button
                              key={nid}
                              type="button"
                              onClick={() => openPrereqRoot(nid)}
                              className="px-2 py-0.5 rounded-full border s-pill-formula text-[11px] font-semibold cursor-pointer hover:opacity-90 transition"
                            >
                              {node.title.split('(')[0].trim()} →
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border s-rail-ok p-4 space-y-1">
              <div
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--ok-text)' }}
              >
                So What Are We Actually Solving For?
              </div>
              <div className="text-xs sm:text-sm s-text-primary leading-relaxed font-medium">
                <MathText text={leanGuide.whatWeAreSolvingFor} />
              </div>
            </div>
          </section>

          {/* BLOCK 3: EXACT THINGS YOU NEED TO KNOW TO SOLVE THIS */}
          <section className="space-y-3.5 min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-2 px-0.5">
              <div>
                <h2
                  className="text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: 'var(--accent-text)' }}
                >
                  <BookOpenCheck className="w-4 h-4" />
                  <span>
                    3 · Exact Things You Need to Know to Solve This ({leanGuide.requirements.length}{' '}
                    Tools Only)
                  </span>
                </h2>
                <p className="text-xs s-text-muted mt-0.5">
                  No filler — only the exact theorems, rules, and formulas needed for this question.
                </p>
              </div>
              <span className="text-xs font-mono s-text-muted">
                {leanGuide.requirements.filter((r) => checkedReqs[r.id]).length} /{' '}
                {leanGuide.requirements.length} got it
              </span>
            </div>

            <div className="space-y-3">
              {leanGuide.requirements.map((req) => {
                const done = Boolean(checkedReqs[req.id])
                return (
                  <article
                    key={req.id}
                    className="rounded-2xl border s-surface p-4 sm:p-5 space-y-3 min-w-0 overflow-x-clip"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm sm:text-[15px] font-bold s-text-primary leading-snug">
                        <MathText text={req.label} />
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setCheckedReqs((prev) => ({ ...prev, [req.id]: !prev[req.id] }))
                        }
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold shrink-0 cursor-pointer transition inline-flex items-center gap-1 ${
                          done ? 's-pill-ok' : 's-btn-ghost'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{done ? 'Got It' : 'Mark Got It'}</span>
                      </button>
                    </div>

                    <div className="text-xs sm:text-sm s-text-secondary leading-relaxed">
                      <MathText text={req.whatYouNeed} />
                    </div>

                    {req.formulaLatex && (
                      <div className="rounded-xl border s-inset px-3.5 py-2.5 overflow-x-auto">
                        <MathText text={`$$${req.formulaLatex}$$`} />
                      </div>
                    )}

                    <div className="text-xs s-text-muted leading-relaxed">
                      <strong className="s-text-secondary">Quick Check: </strong>
                      <MathText text={req.tinyExample} />
                    </div>

                    {req.prereqNodeIds.length > 0 && (
                      <div className="pt-2 border-t s-border flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-semibold s-text-muted mr-1">
                          Don&apos;t know a term here? Unpack:
                        </span>
                        {req.prereqNodeIds.map((nid) => {
                          const node = getLeanPrereqNode(nid)
                          if (!node) return null
                          return (
                            <button
                              key={nid}
                              type="button"
                              onClick={() => openPrereqRoot(nid)}
                              className="px-2.5 py-1 rounded-full border s-pill-formula text-[11px] font-semibold cursor-pointer hover:opacity-90 transition"
                            >
                              {node.title.split('(')[0].trim()} →
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        </>
      )}

      {/* =====================================================================
          BLOCK 4: SINGLE CLEAN STEP-BY-STEP SOLUTION (ZERO DUPLICATES / BLOAT)
         ===================================================================== */}
      {solutionOpen ? (
        <section className="rounded-2xl border s-surface p-4 sm:p-6 space-y-4 min-w-0 overflow-x-clip">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b s-border">
            <span className="px-2.5 py-0.5 rounded-full border s-pill-ok text-[11px] font-bold uppercase tracking-wider">
              {leanGuide ? '4 · Step-by-Step Solution' : 'Step-by-Step Solution'}
            </span>
            <span className="text-xs font-mono font-semibold s-text-primary">
              {question.type === 'NAT' && question.natAnswer
                ? `Answer: ${question.natAnswer.exactDisplay}`
                : `Correct: ${(question.correctOptions || []).join(', ')}`}
            </span>
          </div>

          <ol className="space-y-4 text-sm s-text-primary leading-relaxed">
            {question.intuitiveSolution.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5 min-w-0">
                <span className="w-5 h-5 rounded-full border s-pill-ok font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1 whitespace-pre-line break-words">
                  <MathText
                    text={step
                      .replace(/^\s*(?:Step\s*)?\d+[.):]\s+/i, '')
                      .replace(/^\*\*Step\s+\d+\s*(?:[—–·:-]\s*|\*\*\s*[—–·:-]?\s*)/i, '**')
                      .replace(/^\*\*\*\*/, '')}
                  />
                </div>
              </li>
            ))}
          </ol>

          {/* Takeaways (from Lean Guide if available, otherwise question.howToThink) */}
          {(() => {
            const checklist =
              leanGuide?.takeaways && leanGuide.takeaways.length > 0
                ? leanGuide.takeaways
                : question.howToThink
            if (!checklist || checklist.length === 0) return null
            return (
              <div className="rounded-xl border s-rail-accent p-4 space-y-2 min-w-0">
                <div
                  className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: 'var(--accent-text)' }}
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>
                    {leanGuide ? 'Quick Exam Takeaways' : 'How to Think About These Questions'}
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm s-text-primary leading-relaxed">
                  {checklist.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 min-w-0">
                      <span
                        className="font-bold shrink-0"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        •
                      </span>
                      <div className="min-w-0 flex-1 whitespace-pre-line break-words">
                        <MathText text={tip} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })()}

          <div className="rounded-xl border s-rail-formula p-3.5 text-xs sm:text-sm s-text-primary leading-relaxed">
            <strong
              className="inline-flex items-center gap-1 mr-1"
              style={{ color: 'var(--formula-text)' }}
            >
              <Zap className="w-3.5 h-3.5" /> 5-Second Exam Shortcut:
            </strong>
            <MathText text={question.directShortcutUsed} />
          </div>
        </section>
      ) : (
        <div className="rounded-2xl border border-dashed s-border s-inset p-5 text-center space-y-1.5">
          <div className="text-xs sm:text-sm font-semibold s-text-primary">
            {leanGuide
              ? 'Read the decoded question and exact tools above, pick your answer in Block 1, and click Check Answer (or Reveal Step-by-Step Solution).'
              : 'Attempt the question above — or click "Reveal Step-by-Step Solution" — to check your answer.'}
          </div>
        </div>
      )}

      {/* Bottom Workspace Navigation Bar */}
      <footer className="rounded-2xl border s-surface p-3.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-2 rounded-xl border s-btn-ghost text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Sheet</span>
          </button>
          {prevTopicQ && (
            <button
              type="button"
              onClick={() => onSelectQuestion(chapter.id, prevTopicQ.id, phase)}
              className="px-3 py-2 rounded-xl border s-btn-ghost text-xs font-semibold cursor-pointer"
            >
              ← Prev in Topic
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {nextTopicQ ? (
            <button
              type="button"
              onClick={() => onSelectQuestion(chapter.id, nextTopicQ.id, phase)}
              className="px-4 py-2 rounded-xl s-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>
                Next PYQ in Topic ({topicIndex + 2}/{topicQuestions.length})
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            onNextUnsolved && (
              <button
                type="button"
                onClick={onNextUnsolved}
                className="px-4 py-2 rounded-xl s-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next Unsolved PYQ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )
          )}
        </div>
      </footer>

      {/* =====================================================================
          ZERO-SCROLL-JUMP RECURSIVE PREREQUISITE UNPACK MODAL
         ===================================================================== */}
      {currentPrereq && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/65 backdrop-blur-xs"
          onClick={() => setPrereqStack([])}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border s-surface p-4 sm:p-6 space-y-4 shadow-2xl min-w-0"
            style={{ borderColor: 'var(--formula-border)' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Recursive Breadcrumb Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b s-border">
              <div className="flex flex-wrap items-center gap-1 text-xs min-w-0">
                <Layers className="w-3.5 h-3.5 shrink-0 mr-0.5" style={{ color: 'var(--formula)' }} />
                <span className="font-semibold s-text-muted">Unpack Chain:</span>
                {prereqStack.map((id, idx) => {
                  const node = getLeanPrereqNode(id)
                  const isCurrent = idx === prereqStack.length - 1
                  return (
                    <React.Fragment key={id}>
                      {idx > 0 && <ChevronRight className="w-3 h-3 s-text-muted shrink-0" />}
                      <button
                        type="button"
                        onClick={() => jumpPrereqTo(idx)}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-semibold cursor-pointer transition ${
                          isCurrent
                            ? 's-pill-formula border'
                            : 's-text-secondary hover:s-text-primary'
                        }`}
                      >
                        {node?.title.split('(')[0].trim()}
                      </button>
                    </React.Fragment>
                  )
                })}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {prereqStack.length > 1 && (
                  <button
                    type="button"
                    onClick={popPrereq}
                    className="px-2.5 py-1 rounded-lg border s-btn-ghost text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>Up 1 Level</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPrereqStack([])}
                  title="Close (Esc)"
                  className="p-1.5 rounded-lg border s-btn-ghost cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Active Unpacked Concept Body */}
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${
                    levelBadge(currentPrereq.level).cls
                  }`}
                >
                  {levelBadge(currentPrereq.level).text}
                </span>
                <h3 className="text-sm sm:text-base font-bold s-text-primary">
                  <MathText text={currentPrereq.title} />
                </h3>
                {currentPrereq.symbol && (
                  <span className="px-2 py-0.5 rounded-md border s-pill-neutral font-mono text-[11px] overflow-x-auto max-w-full">
                    <MathText text={currentPrereq.symbol} />
                  </span>
                )}
              </div>

              <div className="text-xs sm:text-sm s-text-primary leading-relaxed">
                <MathText text={currentPrereq.definition} />
              </div>

              <div className="rounded-xl border s-inset p-3.5 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider s-text-muted">
                  Exact Rules / Formula
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm s-text-primary leading-relaxed">
                  {currentPrereq.formulaOrRules.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span style={{ color: 'var(--formula-text)' }} className="font-bold">
                        •
                      </span>
                      <div className="min-w-0 flex-1 whitespace-pre-line">
                        <MathText text={r} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border s-rail-ok p-3 text-xs sm:text-sm s-text-primary leading-relaxed">
                <strong style={{ color: 'var(--ok-text)' }}>Tiny Example: </strong>
                <MathText text={currentPrereq.miniExample} />
              </div>

              {currentPrereq.dependsOn.length > 0 ? (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-semibold s-text-muted mr-1">
                    Still unfamiliar? Dig one level deeper:
                  </span>
                  {currentPrereq.dependsOn.map((depId) => {
                    const dep = getLeanPrereqNode(depId)
                    if (!dep) return null
                    return (
                      <button
                        key={depId}
                        type="button"
                        onClick={() => pushPrereq(depId)}
                        className="px-2.5 py-1 rounded-full border s-pill-formula text-[11px] font-semibold cursor-pointer hover:opacity-90 transition"
                      >
                        Unpack {dep.title.split('(')[0].trim()} →
                      </button>
                    )
                  })}
                </div>
              ) : (
                <div className="text-[11px] font-semibold" style={{ color: 'var(--ok-text)' }}>
                  ✓ Level 0 reached — zero deeper prerequisites needed! Close to return right where
                  you left off.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
