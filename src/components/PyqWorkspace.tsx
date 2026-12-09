import React, { useEffect, useMemo, useState } from 'react'
import type {
  ChapterData,
  ConceptBlock,
  PilotFeedbackItem,
  PracticeQuestion,
  UserProgressState,
} from '../types/curriculum'
import type { SubjectTrackMeta } from '../data/subjectTracks'
import { resolvePrimaryConceptIds } from '../utils/pyqCatalog'
import {
  collectPyqDeepDiveTerms,
  lookupGlossaryTerm,
  type GlossaryIndex,
  type IndexedGlossaryTerm,
} from '../utils/glossaryIndex'
import { DeepDiveTermCard } from './DeepDiveTermCard'
import { MathText } from './MathText'
import { InteractiveSandbox } from './InteractiveSandboxes'
import { InfiniteNumericalGenerator } from './NumericalGenerators'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Lock,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Compass,
  Cpu,
  AlertTriangle,
  Sparkles,
  Zap,
  Target,
  Clock,
  Eye,
  EyeOff,
  FileText,
  FlaskConical,
  MessageSquarePlus,
  Layers,
} from 'lucide-react'

export interface PyqWorkspaceProps {
  chapter: ChapterData
  track: SubjectTrackMeta
  trackChapterNumber: number
  phase: 1 | 2
  question: PracticeQuestion
  topicQuestions: PracticeQuestion[]
  glossaryIndex: GlossaryIndex
  progress: UserProgressState
  onBack: () => void
  onSelectQuestion: (chapterId: string, questionId: string, phase: 1 | 2) => void
  onNextUnsolved?: () => void
  onOpenFullGlossary: (searchTerm?: string) => void
  onRecordAttempt: (questionId: string, correct: boolean, userAnswer: string) => void
  onToggleBookmark: (questionId: string) => void
  onSaveNote: (questionId: string, note: string) => void
  onToggleConcept: (conceptId: string) => void
  onOpenFeedback: (ctx: {
    contextType: PilotFeedbackItem['contextType']
    contextTitle: string
  }) => void
}

const PRIORITY_LABELS: Record<
  ConceptBlock['priority'],
  { label: string; pillClass: string }
> = {
  'core-pillar': { label: 'Core Pillar', pillClass: 's-pill-accent' },
  'high-yield': { label: 'High-Yield Rotating', pillClass: 's-pill-formula' },
  'sleeping-giant': { label: 'Sleeping Giant', pillClass: 's-pill-formula' },
  'scope-boundary': { label: 'Scope Boundary', pillClass: 's-pill-neutral' },
}

const ConceptTeachingCard: React.FC<{
  concept: ConceptBlock
  isPrimary: boolean
  isMastered: boolean
  isExpanded: boolean
  onToggleExpand: () => void
  onToggleMastered: () => void
  onOpenFeedback: () => void
}> = ({
  concept,
  isPrimary,
  isMastered,
  isExpanded,
  onToggleExpand,
  onToggleMastered,
  onOpenFeedback,
}) => {
  const [revealedMini, setRevealedMini] = useState<Record<number, boolean>>({})
  const [showSandbox, setShowSandbox] = useState(false)

  useEffect(() => {
    setRevealedMini({})
    setShowSandbox(false)
  }, [concept.id])

  const pMeta = PRIORITY_LABELS[concept.priority]
  const miniList = concept.theoremAndFormula.workedMiniExamples

  return (
    <div className="rounded-2xl border s-surface overflow-hidden min-w-0">
      {/* Accordion Header */}
      <div className="px-4 sm:px-5 py-3.5 flex items-start sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={onToggleExpand}
          className="text-left flex items-start gap-2.5 flex-1 min-w-0 cursor-pointer"
        >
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
                  isPrimary ? 's-pill-accent' : pMeta.pillClass
                }`}
              >
                {isPrimary ? 'Exact PYQ Anchor Concept' : `Surrounding · ${pMeta.label}`}
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-bold s-text-primary leading-snug">
              <MathText text={concept.title} />
            </h4>
            <p className="text-xs s-text-muted">
              <MathText text={concept.subtitle} />
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onToggleMastered}
          className={`px-3 py-1.5 rounded-xl border text-xs font-semibold shrink-0 cursor-pointer transition inline-flex items-center gap-1.5 ${
            isMastered ? 's-pill-ok' : 's-btn-ghost'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{isMastered ? 'Mastered' : 'Mark Mastered'}</span>
        </button>
      </div>

      {/* Expanded Full v4.0 Concept Teaching Flow */}
      {isExpanded && (
        <div className="px-4 sm:px-6 pb-5 pt-4 border-t s-border space-y-5 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs s-text-muted">
            <span>
              <strong>Builds on:</strong> <MathText text={concept.buildsOn} />
            </span>
            <button
              type="button"
              onClick={onOpenFeedback}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border s-btn-ghost text-[11px] cursor-pointer"
            >
              <MessageSquarePlus className="w-3 h-3" />
              <span>Feedback</span>
            </button>
          </div>

          {/* 0A: Why Are We Studying This? */}
          <div className="rounded-xl border s-rail-accent p-4 space-y-1.5">
            <div
              className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--accent-text)' }}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>1. Why Are We Studying This?</span>
            </div>
            <div className="text-sm s-text-primary leading-relaxed">
              <MathText text={concept.whyStudy} />
            </div>
          </div>

          {/* 0B: Ground Rules */}
          <div className="rounded-xl border s-inset p-4 space-y-2">
            <div
              className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--formula-text)' }}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>2. How the System Actually Works (Ground Rules)</span>
            </div>
            <ul className="space-y-2 text-sm s-text-primary leading-relaxed">
              {concept.groundRules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="font-mono text-xs font-bold mt-0.5 shrink-0"
                    style={{ color: 'var(--formula-text)' }}
                  >
                    {idx + 1}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <MathText text={rule} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 3: Concrete Toy Example */}
          <div className="rounded-xl border s-elevated p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span className="text-xs font-bold uppercase tracking-wider s-text-primary">
                3. Concrete Toy Example — <MathText text={concept.toyExample.title} />
              </span>
            </div>
            <div className="text-sm s-text-secondary leading-relaxed">
              <MathText text={concept.toyExample.scenario} />
            </div>
            <ol className="space-y-2 text-sm s-text-primary">
              {concept.toyExample.walkthroughSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full border s-pill-neutral font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1 leading-relaxed">
                    <MathText text={step} />
                  </div>
                </li>
              ))}
            </ol>
            <div className="rounded-xl border s-rail-ok p-3 text-xs sm:text-sm s-text-primary leading-relaxed">
              <strong style={{ color: 'var(--ok-text)' }}>Aha Moment: </strong>
              <MathText text={concept.toyExample.ahaMoment} />
            </div>
          </div>

          {/* 4: Theorem, Formula & Worked Mini-Examples */}
          <div className="rounded-xl border s-rail-formula p-4 space-y-3">
            <div
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--formula-text)' }}
            >
              4. General Rule &amp; Formula
            </div>
            <div className="text-sm s-text-primary leading-relaxed">
              <MathText text={concept.theoremAndFormula.statement} />
            </div>
            {concept.theoremAndFormula.formulaLatex && (
              <div className="rounded-xl border s-surface px-4 py-3 overflow-x-auto">
                <MathText text={`$$${concept.theoremAndFormula.formulaLatex}$$`} />
              </div>
            )}
            <div className="text-xs sm:text-sm s-text-secondary leading-relaxed">
              <strong className="s-text-primary">Plain-English Decoding: </strong>
              <MathText text={concept.theoremAndFormula.plainEnglishDecoding} />
            </div>

            {miniList.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider s-text-muted">
                    Quick Mini-Drills ({miniList.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const allOpen = miniList.every((_, i) => revealedMini[i])
                      if (allOpen) setRevealedMini({})
                      else {
                        const next: Record<number, boolean> = {}
                        miniList.forEach((_, i) => (next[i] = true))
                        setRevealedMini(next)
                      }
                    }}
                    className="text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {miniList.every((_, i) => revealedMini[i]) ? (
                      <>
                        <EyeOff className="w-3 h-3" /> Hide All
                      </>
                    ) : (
                      <>
                        <Eye className="w-3 h-3" /> Reveal All
                      </>
                    )}
                  </button>
                </div>
                {miniList.map((ex, idx) => {
                  const open = Boolean(revealedMini[idx])
                  return (
                    <div key={idx} className="rounded-xl border s-surface p-3 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs sm:text-sm s-text-primary min-w-0 flex-1">
                          <MathText text={ex.prompt} />
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedMini((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className="px-2.5 py-1 rounded-lg border s-btn-ghost text-[11px] font-semibold shrink-0 cursor-pointer"
                        >
                          {open ? 'Hide' : 'Solution'}
                        </button>
                      </div>
                      {open && (
                        <div className="pt-2 border-t s-border text-xs sm:text-sm s-text-secondary leading-relaxed">
                          <MathText text={ex.solution} />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Optional Interactive Sandbox */}
          {concept.sandboxId && (
            <div className="rounded-xl border s-surface p-3.5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold s-text-primary inline-flex items-center gap-1.5">
                  <FlaskConical className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                  Interactive Visual Lab Available
                </span>
                <button
                  type="button"
                  onClick={() => setShowSandbox((s) => !s)}
                  className="px-3 py-1 rounded-lg border s-btn-ghost text-xs font-semibold cursor-pointer"
                >
                  {showSandbox ? 'Close Lab' : 'Launch Visual Lab'}
                </button>
              </div>
              {showSandbox && <InteractiveSandbox sandboxId={concept.sandboxId} />}
            </div>
          )}

          {/* 5: MSQ & Exam Edge-Case Traps */}
          {concept.msqTraps.length > 0 && (
            <div className="rounded-xl border s-rail-bad p-4 space-y-2.5">
              <div
                className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: 'var(--bad-text)' }}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>5. MSQ &amp; Exam Edge-Case Traps ({concept.msqTraps.length})</span>
              </div>
              <div className="space-y-2.5">
                {concept.msqTraps.map((trap, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border s-surface p-3 space-y-1.5 text-xs sm:text-sm"
                  >
                    <div>
                      <strong style={{ color: 'var(--bad-text)' }}>Myth: </strong>
                      <MathText text={trap.myth} />
                    </div>
                    <div>
                      <strong style={{ color: 'var(--ok-text)' }}>Reality: </strong>
                      <MathText text={trap.reality} />
                    </div>
                    <div className="s-text-muted">
                      <strong>Counterexample: </strong>
                      <MathText text={trap.counterExample} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export const PyqWorkspace: React.FC<PyqWorkspaceProps> = ({
  chapter,
  track,
  trackChapterNumber,
  phase,
  question,
  topicQuestions,
  glossaryIndex,
  progress,
  onBack,
  onSelectQuestion,
  onNextUnsolved,
  onOpenFullGlossary,
  onRecordAttempt,
  onToggleBookmark,
  onSaveNote,
  onToggleConcept,
  onOpenFeedback,
}) => {
  const existingAttempt = progress.questionAttempts[question.id]
  const isBookmarked = Boolean(progress.bookmarkedQuestions[question.id])
  const savedNote = progress.questionNotes[question.id] || ''

  const [selectedOptions, setSelectedOptions] = useState<Array<'A' | 'B' | 'C' | 'D'>>([])
  const [natInput, setNatInput] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [stage2Unlocked, setStage2Unlocked] = useState<boolean>(Boolean(existingAttempt))
  const [expandedConcepts, setExpandedConcepts] = useState<Record<string, boolean>>({})
  const [neighborhoodTab, setNeighborhoodTab] = useState<
    null | 'playbook' | 'arsenal' | 'variations'
  >(null)
  const [deepDiveOpen, setDeepDiveOpen] = useState(false)
  const [deepDiveScope, setDeepDiveScope] = useState<'foundations' | 'chapter'>('foundations')
  const [activeDeepTermUid, setActiveDeepTermUid] = useState<string | null>(null)
  const [deepDiveTrail, setDeepDiveTrail] = useState<IndexedGlossaryTerm[]>([])
  const [showNoteBox, setShowNoteBox] = useState(Boolean(savedNote))
  const [noteDraft, setNoteDraft] = useState(savedNote)
  const [elapsedSec, setElapsedSec] = useState(0)

  // Inline extra-variation state
  const [activeExtraIdx, setActiveExtraIdx] = useState(0)
  const [extraSelection, setExtraSelection] = useState<Array<'A' | 'B' | 'C' | 'D'>>([])
  const [extraNat, setExtraNat] = useState('')
  const [extraResult, setExtraResult] = useState<null | boolean>(null)

  const primaryConceptIds = useMemo(
    () => resolvePrimaryConceptIds(chapter, question),
    [chapter, question]
  )

  const primaryConcepts = useMemo(
    () => chapter.concepts.filter((c) => primaryConceptIds.includes(c.id)),
    [chapter.concepts, primaryConceptIds]
  )

  const surroundingConcepts = useMemo(
    () => chapter.concepts.filter((c) => !primaryConceptIds.includes(c.id)),
    [chapter.concepts, primaryConceptIds]
  )

  const extraQuestions = useMemo(() => {
    const anchorIds = new Set(topicQuestions.map((q) => q.id))
    return chapter.questions.filter((q) => !anchorIds.has(q.id))
  }, [chapter.questions, topicQuestions])

  const { chapterTerms, pyqFoundations } = useMemo(
    () => collectPyqDeepDiveTerms(chapter, question, glossaryIndex),
    [chapter, question, glossaryIndex]
  )

  const openDeepDiveTerm = (term: IndexedGlossaryTerm, fromTerm?: IndexedGlossaryTerm) => {
    setDeepDiveOpen(true)
    setDeepDiveScope(term.source === 'foundation' ? 'foundations' : 'chapter')
    setActiveDeepTermUid(term.uid)
    if (fromTerm) {
      setDeepDiveTrail((prev) => [...prev, fromTerm])
    } else {
      setDeepDiveTrail([])
    }
  }

  const handlePrerequisiteClick = (fromTerm: IndexedGlossaryTerm, prereqName: string) => {
    const resolved = lookupGlossaryTerm(prereqName, glossaryIndex, chapter.id)
    if (!resolved) return
    openDeepDiveTerm(resolved, fromTerm)
  }

  // Reset local workspace state whenever active question changes
  useEffect(() => {
    const prev = progress.questionAttempts[question.id]
    setSelectedOptions([])
    setNatInput('')
    setShowHint(false)
    setStage2Unlocked(Boolean(prev))
    const initExpanded: Record<string, boolean> = {}
    if (primaryConceptIds[0]) initExpanded[primaryConceptIds[0]] = true
    setExpandedConcepts(initExpanded)
    setNeighborhoodTab(null)
    setDeepDiveOpen(false)
    setActiveDeepTermUid(null)
    setDeepDiveTrail([])
    setNoteDraft(progress.questionNotes[question.id] || '')
    setShowNoteBox(Boolean(progress.questionNotes[question.id]))
    setElapsedSec(0)
    setActiveExtraIdx(0)
    setExtraSelection([])
    setExtraNat('')
    setExtraResult(null)
  }, [question.id])

  // Lightweight per-question stopwatch (pauses once Stage 2 unlocks)
  useEffect(() => {
    if (stage2Unlocked) return
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [stage2Unlocked, question.id])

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
    setStage2Unlocked(true)
    if (primaryConceptIds[0]) {
      setExpandedConcepts((prev) => ({ ...prev, [primaryConceptIds[0]]: true }))
    }
  }

  const handleStuck = () => {
    if (!existingAttempt) {
      onRecordAttempt(question.id, false, 'Unlocked concept first')
    }
    setStage2Unlocked(true)
    if (primaryConceptIds[0]) {
      setExpandedConcepts((prev) => ({ ...prev, [primaryConceptIds[0]]: true }))
    }
  }

  const canSubmit =
    question.type === 'NAT' ? natInput.trim().length > 0 : selectedOptions.length > 0

  const currentExtra = extraQuestions[activeExtraIdx]

  const handleCheckExtra = () => {
    if (!currentExtra) return
    let ok = false
    if (currentExtra.type === 'NAT' && currentExtra.natAnswer) {
      const num = parseFloat(extraNat.trim())
      ok =
        !Number.isNaN(num) &&
        num >= currentExtra.natAnswer.min &&
        num <= currentExtra.natAnswer.max
    } else {
      const expected = [...(currentExtra.correctOptions || [])].sort().join(',')
      const actual = [...extraSelection].sort().join(',')
      ok = actual.length > 0 && actual === expected
    }
    setExtraResult(ok)
    onRecordAttempt(
      currentExtra.id,
      ok,
      currentExtra.type === 'NAT' ? extraNat.trim() : extraSelection.join(',')
    )
  }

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
          STAGE 1: SOLVE THE PYQ COLD (ZERO THEORY SPOILERS)
         ===================================================================== */}
      <section className="rounded-2xl border s-surface p-4 sm:p-6 space-y-4 min-w-0 overflow-x-clip">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b s-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full border s-pill-accent text-[11px] font-bold uppercase tracking-wider">
              Stage 1 · Solve First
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

          {existingAttempt ? (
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
                  <XCircle className="w-3.5 h-3.5" /> Needs Concept Fix
                </>
              )}
            </span>
          ) : (
            <span className="text-[11px] s-text-muted">
              Concepts stay hidden until you submit or click Stuck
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
            {stage2Unlocked && question.natAnswer && (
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
              const rowClass = stage2Unlocked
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
                    {stage2Unlocked && opt.whyTrueOrFalse && (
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
            <strong style={{ color: 'var(--formula-text)' }}>💡 Trigger Hint: </strong>
            <MathText text={question.triggerHint} />
          </div>
        )}

        {/* Stage 1 Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="button"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className="px-4 py-2 rounded-xl s-btn-primary text-xs sm:text-sm font-semibold cursor-pointer transition disabled:opacity-45 disabled:cursor-not-allowed"
          >
            Check Answer &amp; Unlock Concepts
          </button>

          {!stage2Unlocked && (
            <button
              type="button"
              onClick={handleStuck}
              className="px-4 py-2 rounded-xl border s-btn-ghost text-xs sm:text-sm font-semibold cursor-pointer transition"
            >
              I&apos;m Stuck → Teach Me Now
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="px-3 py-2 rounded-xl text-xs font-medium s-text-secondary hover:s-text-primary inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" style={{ color: 'var(--formula)' }} />
            <span>{showHint ? 'Hide Hint' : 'Trigger Hint'}</span>
          </button>
        </div>
      </section>

      {/* =====================================================================
          STAGE 2: EXACT FIX + FULL SURROUNDING CONCEPT NEIGHBORHOOD
         ===================================================================== */}
      {!stage2Unlocked ? (
        <div className="rounded-2xl border border-dashed s-border s-inset p-6 text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-sm font-semibold s-text-primary">
            <Lock className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span>
              Exact Solution + Full Surrounding Concept Neighborhood ({chapter.concepts.length}{' '}
              Concepts)
            </span>
          </div>
          <p className="text-xs s-text-muted max-w-lg mx-auto leading-relaxed">
            Attempt the PYQ above (or click <strong>&ldquo;I&apos;m Stuck → Teach Me Now&rdquo;</strong>
            ) to unlock the exact solution, the primary concept that cracks this question, and every
            surrounding sibling concept in this syllabus heading.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* 2A: Direct Solution, How-to-Think Checklist & Shortcut */}
          <section className="rounded-2xl border s-surface p-4 sm:p-6 space-y-4 min-w-0 overflow-x-clip">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full border s-pill-ok text-[11px] font-bold uppercase tracking-wider">
                Stage 2A · Exact Solution for This PYQ
              </span>
              <span className="text-xs font-mono font-semibold s-text-primary">
                {question.type === 'NAT' && question.natAnswer
                  ? `Answer: ${question.natAnswer.exactDisplay}`
                  : `Correct: ${(question.correctOptions || []).join(', ')}`}
              </span>
            </div>

            <ol className="space-y-3.5 text-sm s-text-primary leading-relaxed min-w-0">
              {question.intuitiveSolution.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                  <span className="w-5 h-5 rounded-full border s-pill-ok font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1 whitespace-pre-line break-words">
                    <MathText
                      text={step
                        .replace(/^\s*\*\*Step\s+\d+[.):—–·-]?\*\*\s*[—–·:-]?\s*/i, '')
                        .replace(/^\s*Step\s+\d+\s*[.):—–·-]\s*/i, '')
                        .replace(/^\s*\d+[.):]\s+/, '')
                        .replace(/^\s*\*\*Step\s+\d+\s*[.):—–·-]\s*/i, '**')}
                    />
                  </div>
                </li>
              ))}
            </ol>

            {question.howToThink && question.howToThink.length > 0 && (
              <div className="rounded-xl border s-border s-rail-accent p-3.5 sm:p-4 space-y-2.5 min-w-0">
                <div
                  className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: 'var(--accent-text)' }}
                >
                  <Compass className="w-3.5 h-3.5 shrink-0" />
                  <span>How to Think About These Questions</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm s-text-primary leading-relaxed min-w-0">
                  {question.howToThink.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 min-w-0">
                      <span
                        className="font-mono text-xs font-bold mt-0.5 shrink-0"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {idx + 1}.
                      </span>
                      <div className="min-w-0 flex-1 whitespace-pre-line break-words">
                        <MathText text={item} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-xl border s-border s-rail-formula p-3.5 text-xs sm:text-sm s-text-primary leading-relaxed min-w-0 break-words">
              <strong style={{ color: 'var(--formula-text)' }}>⚡ Direct Exam Shortcut: </strong>
              <MathText text={question.directShortcutUsed} />
            </div>
          </section>

          {/* =================================================================
              DEEP-DIVE GLOSSARY & ZERO-PREREQUISITE FOUNDATIONS (Replaces Key Words)
             ================================================================= */}
          <section className="rounded-2xl border s-surface s-rail-formula p-4 sm:p-5 space-y-3.5 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex items-center gap-2 text-xs">
                  <BookOpen className="w-4 h-4 shrink-0" style={{ color: 'var(--formula)' }} />
                  <span
                    className="font-bold uppercase tracking-wider text-[11px]"
                    style={{ color: 'var(--formula-text)' }}
                  >
                    Deep-Dive Glossary &amp; Zero-Prerequisite Foundations
                  </span>
                </div>
                <p className="text-xs s-text-secondary leading-relaxed">
                  See an unfamiliar word in the solution above? Click any term below to unpack{' '}
                  <strong>what it is</strong>, <strong>why it exists</strong>,{' '}
                  <strong>how it works</strong>, a <strong>toy example</strong>, and every basic
                  building block underneath it.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setDeepDiveOpen((o) => !o)
                    if (!deepDiveOpen && !activeDeepTermUid) {
                      const first = pyqFoundations[0] || chapterTerms[0]
                      if (first) {
                        setDeepDiveScope(first.source === 'foundation' ? 'foundations' : 'chapter')
                        setActiveDeepTermUid(first.uid)
                      }
                    }
                  }}
                  className="px-3 py-1.5 rounded-xl border s-btn-ghost text-xs font-semibold cursor-pointer inline-flex items-center gap-1"
                >
                  {deepDiveOpen ? (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" /> Hide Deep-Dive
                    </>
                  ) : (
                    <>
                      <ChevronRight className="w-3.5 h-3.5" /> Open All (
                      {pyqFoundations.length + chapterTerms.length})
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenFullGlossary()}
                  className="px-3 py-1.5 rounded-xl border s-pill-formula text-xs font-semibold cursor-pointer"
                >
                  Full Glossary Tab →
                </button>
              </div>
            </div>

            {/* Instant Quick-Jump Chips for Foundations Used in THIS PYQ */}
            {pyqFoundations.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold s-text-muted mr-1">
                  Basics used here:
                </span>
                {pyqFoundations.map((f) => {
                  const isActive = deepDiveOpen && activeDeepTermUid === f.uid
                  return (
                    <button
                      key={f.uid}
                      type="button"
                      onClick={() => openDeepDiveTerm(f)}
                      className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold cursor-pointer transition ${
                        isActive ? 's-pill-accent' : 's-pill-formula hover:opacity-90'
                      }`}
                    >
                      {f.term}
                    </button>
                  )
                })}
              </div>
            )}

            {/* Expanded Deep-Dive Browser */}
            {deepDiveOpen && (
              <div className="pt-3 border-t s-border space-y-3">
                {/* Scope Switch + Prerequisite Breadcrumb */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex p-1 rounded-xl border s-inset gap-1">
                    {pyqFoundations.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setDeepDiveScope('foundations')
                          setDeepDiveTrail([])
                        }}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                          deepDiveScope === 'foundations' ? 's-btn-primary' : 's-text-secondary'
                        }`}
                      >
                        ★ Zero-Prereq Foundations ({pyqFoundations.length})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setDeepDiveScope('chapter')
                        setDeepDiveTrail([])
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        deepDiveScope === 'chapter' ? 's-btn-primary' : 's-text-secondary'
                      }`}
                    >
                      This Topic&apos;s Terms ({chapterTerms.length})
                    </button>
                  </div>

                  {deepDiveTrail.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        const prev = deepDiveTrail[deepDiveTrail.length - 1]
                        setDeepDiveTrail((t) => t.slice(0, -1))
                        setDeepDiveScope(prev.source === 'foundation' ? 'foundations' : 'chapter')
                        setActiveDeepTermUid(prev.uid)
                      }}
                      className="px-2.5 py-1 rounded-lg border s-pill-accent text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Layers className="w-3 h-3" />
                      <span>← Back to {deepDiveTrail[deepDiveTrail.length - 1].term}</span>
                    </button>
                  )}
                </div>

                {/* Term Cards */}
                <div className="space-y-2.5">
                  {(deepDiveScope === 'foundations' && pyqFoundations.length > 0
                    ? pyqFoundations
                    : chapterTerms
                  ).map((term) => (
                    <DeepDiveTermCard
                      key={term.uid}
                      term={term}
                      isExpanded={activeDeepTermUid === term.uid}
                      highlight={activeDeepTermUid === term.uid && deepDiveTrail.length > 0}
                      onToggleExpand={() =>
                        setActiveDeepTermUid((cur) => (cur === term.uid ? null : term.uid))
                      }
                      onSelectPrerequisite={(pName) => handlePrerequisiteClick(term, pName)}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* 2B: Exact Primary Concept(s) Needed for THIS PYQ */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
              <div>
                <h3
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--accent-text)' }}
                >
                  Stage 2B · Exact Concept{primaryConcepts.length > 1 ? 's' : ''} Needed for This
                  PYQ ({primaryConcepts.length})
                </h3>
                <p className="text-xs s-text-muted mt-0.5">
                  Start here to fix the exact theory behind {question.sourceLabel}, then check it
                  off.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {primaryConcepts.map((c) => (
                <ConceptTeachingCard
                  key={c.id}
                  concept={c}
                  isPrimary
                  isMastered={Boolean(progress.completedConcepts[c.id])}
                  isExpanded={Boolean(expandedConcepts[c.id])}
                  onToggleExpand={() =>
                    setExpandedConcepts((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                  }
                  onToggleMastered={() => onToggleConcept(c.id)}
                  onOpenFeedback={() =>
                    onOpenFeedback({ contextType: 'concept', contextTitle: c.title })
                  }
                />
              ))}
            </div>
          </section>

          {/* 2C: Full Surrounding Concept Neighborhood */}
          <section className="space-y-3 pt-1">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-0.5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider s-text-primary">
                  Stage 2C · Surrounding Concept Neighborhood (
                  {surroundingConcepts.length} Sibling Concept
                  {surroundingConcepts.length === 1 ? '' : 's'})
                </h3>
                <p className="text-xs s-text-muted mt-0.5">
                  Master the concepts around this PYQ so any 2027 twist on &ldquo;{chapter.title}
                  &rdquo; feels familiar.
                </p>
              </div>

              {/* Neighborhood Toolkit Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setNeighborhoodTab((t) => (t === 'playbook' ? null : 'playbook'))
                  }
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer inline-flex items-center gap-1 ${
                    neighborhoodTab === 'playbook' ? 's-pill-accent' : 's-btn-ghost'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Playbook ({chapter.howToThinkPlaybook.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setNeighborhoodTab((t) => (t === 'arsenal' ? null : 'arsenal'))
                  }
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer inline-flex items-center gap-1 ${
                    neighborhoodTab === 'arsenal' ? 's-pill-accent' : 's-btn-ghost'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Arsenal ({chapter.arsenalCards.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setNeighborhoodTab((t) => (t === 'variations' ? null : 'variations'))
                  }
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer inline-flex items-center gap-1 ${
                    neighborhoodTab === 'variations' ? 's-pill-accent' : 's-btn-ghost'
                  }`}
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>Extra Drills ({extraQuestions.length} + ∞)</span>
                </button>
              </div>
            </div>

            {/* Neighborhood Drawer Content */}
            {neighborhoodTab === 'playbook' && (
              <div className="rounded-2xl border s-surface p-4 sm:p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider s-text-muted">
                  How-To-Think Playbook — Pattern Triggers &amp; Mental Shifts
                </div>
                {chapter.howToThinkPlaybook.map((pb) => (
                  <div key={pb.id} className="rounded-xl border s-inset p-4 space-y-2.5 text-xs sm:text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold s-text-primary">
                        <MathText text={pb.title} />
                      </span>
                      <span className="px-2 py-0.5 rounded-full border s-pill-formula text-[10px] font-semibold">
                        {pb.difficulty}
                      </span>
                    </div>
                    <div className="s-text-secondary">
                      <MathText text={pb.problemStatement} />
                    </div>
                    <div className="rounded-lg border s-rail-accent p-2.5 text-xs">
                      <strong style={{ color: 'var(--accent-text)' }}>Trigger Cue: </strong>
                      <MathText text={pb.triggerCue} />
                    </div>
                    <div className="rounded-lg border s-rail-ok p-2.5 text-xs">
                      <strong style={{ color: 'var(--ok-text)' }}>Mental Shift: </strong>
                      <MathText text={pb.mentalShift} />
                    </div>
                    <div className="text-xs s-text-muted">
                      <strong>Lock-in:</strong> <MathText text={pb.lockInTakeaway} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {neighborhoodTab === 'arsenal' && (
              <div className="rounded-2xl border s-surface p-4 sm:p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider s-text-muted">
                  Topic Formula Arsenal — 10-Second Weapons
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {chapter.arsenalCards.map((card) => (
                    <div key={card.id} className="rounded-xl border s-inset p-3.5 space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded border s-pill-formula text-[10px] font-bold">
                        <MathText text={card.badge} />
                      </span>
                      <div className="text-xs s-text-secondary">
                        <strong>When you spot:</strong> <MathText text={card.whenYouSpot} />
                      </div>
                      <div className="rounded-lg border s-surface p-2.5 overflow-x-auto">
                        <MathText text={`$$${card.directWeaponLatex}$$`} />
                      </div>
                      <div className="text-xs s-text-primary">
                        <MathText text={card.instantRule} />
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--bad-text)' }}>
                        <strong>Fatal Trap:</strong> <MathText text={card.oneFatalTrap} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {neighborhoodTab === 'variations' && (
              <div className="rounded-2xl border s-surface p-4 sm:p-5 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider s-text-muted">
                  Lock the &ldquo;Last 20%&rdquo; — Extra Warmups, Tricky Twists &amp; Infinite NAT
                  Drills
                </div>

                {currentExtra && (
                  <div className="rounded-xl border s-inset p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="px-2 py-0.5 rounded border s-pill-formula font-mono font-semibold uppercase">
                          {currentExtra.tier}
                        </span>
                        <span className="font-mono font-semibold s-text-primary">
                          {currentExtra.sourceLabel}
                        </span>
                        <span className="s-text-muted font-mono">
                          ({activeExtraIdx + 1}/{extraQuestions.length})
                        </span>
                      </div>
                      {extraQuestions.length > 1 && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveExtraIdx(
                                (i) => (i - 1 + extraQuestions.length) % extraQuestions.length
                              )
                              setExtraSelection([])
                              setExtraNat('')
                              setExtraResult(null)
                            }}
                            className="px-2.5 py-1 rounded-lg border s-btn-ghost text-xs cursor-pointer"
                          >
                            Prev
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveExtraIdx((i) => (i + 1) % extraQuestions.length)
                              setExtraSelection([])
                              setExtraNat('')
                              setExtraResult(null)
                            }}
                            className="px-2.5 py-1 rounded-lg border s-btn-ghost text-xs cursor-pointer"
                          >
                            Next
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="text-sm s-text-primary leading-relaxed">
                      <MathText text={currentExtra.stem} />
                    </div>

                    {currentExtra.type === 'NAT' ? (
                      <input
                        type="text"
                        inputMode="decimal"
                        value={extraNat}
                        onChange={(e) => setExtraNat(e.target.value)}
                        placeholder="Numeric answer..."
                        className="px-3 py-1.5 rounded-lg border s-input text-xs font-mono w-44"
                      />
                    ) : (
                      <div className="space-y-1.5">
                        {(currentExtra.options || []).map((opt) => {
                          const picked = extraSelection.includes(opt.id)
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setExtraSelection((prev) =>
                                  currentExtra.type === 'MCQ'
                                    ? [opt.id]
                                    : prev.includes(opt.id)
                                      ? prev.filter((x) => x !== opt.id)
                                      : [...prev, opt.id].sort()
                                )
                              }
                              className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-start gap-2 cursor-pointer ${
                                picked ? 's-pill-accent' : 's-surface'
                              }`}
                            >
                              <span className="font-mono font-bold">{opt.id}.</span>
                              <div className="min-w-0 flex-1">
                                <MathText text={opt.text} />
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleCheckExtra}
                      className="px-3.5 py-1.5 rounded-lg s-btn-primary text-xs font-semibold cursor-pointer"
                    >
                      Check Variation
                    </button>

                    {extraResult !== null && (
                      <div
                        className={`rounded-lg border p-3 text-xs space-y-1.5 ${
                          extraResult ? 's-rail-ok' : 's-rail-bad'
                        }`}
                      >
                        <div className="font-bold">
                          {extraResult ? '✓ Nailed it!' : '✕ Check the reasoning below:'}{' '}
                          {currentExtra.type === 'NAT' && currentExtra.natAnswer
                            ? `(${currentExtra.natAnswer.exactDisplay})`
                            : `(${(currentExtra.correctOptions || []).join(', ')})`}
                        </div>
                        <div className="s-text-primary">
                          <MathText text={currentExtra.directShortcutUsed} />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <InfiniteNumericalGenerator generatorId={chapter.generatorId} />
              </div>
            )}

            {/* Sibling Concept Cards */}
            {surroundingConcepts.length > 0 ? (
              <div className="space-y-3">
                {surroundingConcepts.map((c) => (
                  <ConceptTeachingCard
                    key={c.id}
                    concept={c}
                    isPrimary={false}
                    isMastered={Boolean(progress.completedConcepts[c.id])}
                    isExpanded={Boolean(expandedConcepts[c.id])}
                    onToggleExpand={() =>
                      setExpandedConcepts((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                    }
                    onToggleMastered={() => onToggleConcept(c.id)}
                    onOpenFeedback={() =>
                      onOpenFeedback({ contextType: 'concept', contextTitle: c.title })
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border s-inset p-3.5 text-xs s-text-muted">
                All concepts in this syllabus heading are already highlighted directly above in
                Stage 2B. Use the Key Words, Playbook, Arsenal, or Extra Drills buttons above to
                lock in every edge case.
              </div>
            )}
          </section>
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
    </div>
  )
}
