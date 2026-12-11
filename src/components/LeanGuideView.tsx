import React, { useEffect, useState } from 'react'
import {
  LA_Q1_PREREQ_NODES,
  LINEAR_ALGEBRA_LEAN_QUESTIONS,
  type LeanPrereqNode,
} from '../data/leanGuide/linearAlgebraQ1'
import { MathText } from './MathText'
import {
  CheckCircle2,
  XCircle,
  Layers,
  ArrowLeft,
  ChevronRight,
  Zap,
  Target,
  Lightbulb,
  BookOpenCheck,
  SearchCheck,
  X,
} from 'lucide-react'

export const LeanGuideView: React.FC = () => {
  const entry = LINEAR_ALGEBRA_LEAN_QUESTIONS[0]
  const q = entry.question

  const [selectedOpt, setSelectedOpt] = useState<'A' | 'B' | 'C' | 'D' | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [checkedReqs, setCheckedReqs] = useState<Record<string, boolean>>({})
  /** Recursive drill-down stack of prerequisite node IDs (opened in zero-scroll-jump overlay) */
  const [prereqStack, setPrereqStack] = useState<string[]>([])
  const [showSolution, setShowSolution] = useState(false)

  const currentPrereqId = prereqStack.length > 0 ? prereqStack[prereqStack.length - 1] : null
  const currentPrereq: LeanPrereqNode | null = currentPrereqId
    ? LA_Q1_PREREQ_NODES[currentPrereqId] || null
    : null

  // Allow Esc key to close the recursive unpack modal
  useEffect(() => {
    if (!currentPrereq) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrereqStack([])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [currentPrereq])

  const openPrereqRoot = (nodeId: string) => {
    setPrereqStack([nodeId])
  }

  const pushPrereq = (nodeId: string) => {
    setPrereqStack((prev) => {
      const existingIdx = prev.indexOf(nodeId)
      if (existingIdx !== -1) return prev.slice(0, existingIdx + 1)
      return [...prev, nodeId]
    })
  }

  const popPrereq = () => {
    setPrereqStack((prev) => prev.slice(0, -1))
  }

  const jumpPrereqTo = (idx: number) => {
    setPrereqStack((prev) => prev.slice(0, idx + 1))
  }

  const toggleReq = (id: string) => {
    setCheckedReqs((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const isCorrect =
    submitted && selectedOpt !== null && Boolean(q.correctOptions?.includes(selectedOpt))
  const reqsDoneCount = entry.requirements.filter((r) => checkedReqs[r.id]).length

  const levelBadge = (level: 0 | 1 | 2) => {
    if (level === 0) return { text: 'Level 0 · Rock-Bottom Basic', cls: 's-pill-ok' }
    if (level === 1) return { text: 'Level 1 · Core Building Block', cls: 's-pill-formula' }
    return { text: 'Level 2 · Derived Tool', cls: 's-pill-accent' }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 min-w-0">
      {/* Compact Lean Header */}
      <header className="rounded-2xl border s-surface s-rail-accent p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-0.5 rounded-full border s-pill-accent font-semibold">
              {entry.subject} · Lean Question-First Guide
            </span>
            <span className="px-2 py-0.5 rounded-full border s-pill-formula font-mono text-[11px]">
              Calibration Pilot · Q{entry.questionNumber} of 22
            </span>
          </div>
          <h1 className="text-base sm:text-lg font-bold s-text-primary">
            Decode the Question → Exact Tools Needed (Recursive to Level 0) → Full Solution
          </h1>
        </div>
        <div className="text-xs font-mono s-text-muted shrink-0">
          Tools ready: {reqsDoneCount} / {entry.requirements.length}
        </div>
      </header>

      {/* =====================================================================
          BLOCK 1: THE QUESTION
         ===================================================================== */}
      <section className="rounded-2xl border s-surface p-4 sm:p-6 space-y-4 min-w-0 overflow-x-clip">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b s-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full border s-pill-accent text-[11px] font-bold uppercase tracking-wider">
              1 · The Question
            </span>
            <span className="text-xs font-mono font-bold s-text-primary">{q.sourceLabel}</span>
            <span className="px-2 py-0.5 rounded-md border s-pill-neutral text-[11px] font-mono">
              {q.marks} Mark · {q.type}
            </span>
          </div>

          {submitted && (
            <span
              className={`px-2.5 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 ${
                isCorrect ? 's-pill-ok' : 's-pill-bad'
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Correct!
                </>
              ) : (
                <>
                  <XCircle className="w-3.5 h-3.5" /> Correct answer is C (16π)
                </>
              )}
            </span>
          )}
        </div>

        <div className="text-sm sm:text-base s-text-primary leading-relaxed">
          <MathText text={q.stem} />
        </div>

        {/* Options */}
        <div className="space-y-2">
          {(q.options || []).map((opt) => {
            const picked = selectedOpt === opt.id
            const right = Boolean(q.correctOptions?.includes(opt.id))
            const showEval = submitted || showSolution
            const rowStyle = showEval
              ? right
                ? 's-rail-ok border'
                : picked
                  ? 's-rail-bad border'
                  : 's-inset border s-border'
              : picked
                ? 's-pill-accent border'
                : 's-inset border s-border hover:bg-[var(--bg-hover)]'

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedOpt(opt.id)}
                className={`w-full text-left p-3 sm:p-3.5 rounded-xl transition cursor-pointer flex items-start gap-3 min-w-0 ${rowStyle}`}
              >
                <span className="px-2 py-0.5 rounded-md border s-pill-neutral font-mono font-bold text-xs shrink-0 mt-0.5">
                  {opt.id}
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="text-sm s-text-primary">
                    <MathText text={opt.text} />
                  </div>
                  {showEval && (
                    <div className="text-xs s-text-secondary pt-1 border-t s-border leading-relaxed">
                      <MathText text={opt.whyTrueOrFalse} />
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>

        {showHint && (
          <div className="rounded-xl border s-rail-formula p-3 text-xs sm:text-sm s-text-primary">
            <strong style={{ color: 'var(--formula-text)' }}>Hint: </strong>
            <MathText text={q.triggerHint} />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={!selectedOpt}
            onClick={() => {
              setSubmitted(true)
              setShowSolution(true)
            }}
            className="px-4 py-2 rounded-xl s-btn-primary text-xs sm:text-sm font-semibold cursor-pointer transition disabled:opacity-45 disabled:cursor-not-allowed"
          >
            Check Answer
          </button>
          <button
            type="button"
            onClick={() => setShowSolution((s) => !s)}
            className="px-4 py-2 rounded-xl border s-btn-ghost text-xs sm:text-sm font-semibold cursor-pointer transition"
          >
            {showSolution ? 'Hide Solution' : 'Reveal Step-by-Step Solution'}
          </button>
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
          BLOCK 2: DECODE THE QUESTION FIRST (EVERY SYMBOL & TERM TRANSLATED)
         ===================================================================== */}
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
            Never jump into solving until every symbol in the question makes 100% sense. Click any
            yellow chip to unpack that term recursively without losing your scroll spot.
          </p>
        </div>

        {/* Left-to-right breakdown of the stem */}
        <div className="space-y-2.5">
          {entry.questionBreakdown.map((item, idx) => (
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
                      const node = LA_Q1_PREREQ_NODES[nid]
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

        {/* Plain-English Goal Callout */}
        <div className="rounded-xl border s-rail-ok p-4 space-y-1">
          <div
            className="text-[11px] font-bold uppercase tracking-wider"
            style={{ color: 'var(--ok-text)' }}
          >
            So What Are We Actually Solving For?
          </div>
          <div className="text-xs sm:text-sm s-text-primary leading-relaxed font-medium">
            <MathText text={entry.whatWeAreSolvingFor} />
          </div>
        </div>
      </section>

      {/* =====================================================================
          BLOCK 3: EXACT TOOLS YOU NEED TO KNOW TO SOLVE IT
         ===================================================================== */}
      <section className="space-y-3.5 min-w-0">
        <div className="px-0.5">
          <h2
            className="text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-1.5"
            style={{ color: 'var(--accent-text)' }}
          >
            <BookOpenCheck className="w-4 h-4" />
            <span>3 · Exact Things You Need to Know to Solve This (4 Tools Only)</span>
          </h2>
          <p className="text-xs s-text-muted mt-0.5">
            Once the question makes sense, these 4 exact facts solve it. Click any yellow chip to
            unpack underlying concepts recursively down to Level 0.
          </p>
        </div>

        <div className="space-y-3">
          {entry.requirements.map((req) => {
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
                    onClick={() => toggleReq(req.id)}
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
                      const node = LA_Q1_PREREQ_NODES[nid]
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

      {/* =====================================================================
          BLOCK 4: STEP-BY-STEP SOLUTION (ZERO SKIPPED ALGEBRA)
         ===================================================================== */}
      {showSolution ? (
        <section className="rounded-2xl border s-surface p-4 sm:p-6 space-y-4 min-w-0 overflow-x-clip">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b s-border">
            <span className="px-2.5 py-0.5 rounded-full border s-pill-ok text-[11px] font-bold uppercase tracking-wider">
              4 · Step-by-Step Solution (Zero Skipped Steps)
            </span>
            <span className="text-xs font-mono font-bold s-text-primary">Correct: (C) 16π</span>
          </div>

          <ol className="space-y-4 text-sm s-text-primary leading-relaxed">
            {q.intuitiveSolution.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5 min-w-0">
                <span className="w-5 h-5 rounded-full border s-pill-ok font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1 whitespace-pre-line break-words">
                  <MathText text={step.replace(/^\*\*Step\s+\d+\s*[—–·:-]\s*/i, '**')} />
                </div>
              </li>
            ))}
          </ol>

          {/* Compact Exam Takeaways */}
          <div className="rounded-xl border s-rail-accent p-4 space-y-2">
            <div
              className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--accent-text)' }}
            >
              <Target className="w-3.5 h-3.5" />
              <span>3 Quick Exam Takeaways</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm s-text-primary leading-relaxed">
              {entry.takeaways.map((t, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span style={{ color: 'var(--accent-text)' }} className="font-bold">
                    •
                  </span>
                  <div className="min-w-0 flex-1">
                    <MathText text={t} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 5-Second Shortcut */}
          <div className="rounded-xl border s-rail-formula p-3.5 text-xs sm:text-sm s-text-primary leading-relaxed">
            <strong
              className="inline-flex items-center gap-1 mr-1"
              style={{ color: 'var(--formula-text)' }}
            >
              <Zap className="w-3.5 h-3.5" /> 5-Second Exam Shortcut:
            </strong>
            <MathText text={q.directShortcutUsed} />
          </div>
        </section>
      ) : (
        <div className="rounded-2xl border border-dashed s-border s-inset p-5 text-center space-y-2">
          <div className="text-xs sm:text-sm font-semibold s-text-primary">
            Read the decoded question and 4 tools above, try picking an option in Block 1, and click{' '}
            <strong>Check Answer</strong> (or <strong>Reveal Step-by-Step Solution</strong>).
          </div>
        </div>
      )}

      {/* Calibration Footer */}
      <footer className="rounded-xl border s-inset px-4 py-3 text-xs s-text-muted">
        <strong>Calibration Pilot (Linear Algebra Q1 of 22):</strong> Test decoding the question,
        clicking any yellow prerequisite chip (including <em>Vector Space</em>) to drill down to
        Level 0, and reading the solution. Once you&apos;re happy, give the signal for Question 2!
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
                  const node = LA_Q1_PREREQ_NODES[id]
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

              {/* Deeper Recursive Links OR Rock-Bottom Indicator */}
              {currentPrereq.dependsOn.length > 0 ? (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-semibold s-text-muted mr-1">
                    Still unfamiliar? Dig one level deeper:
                  </span>
                  {currentPrereq.dependsOn.map((depId) => {
                    const dep = LA_Q1_PREREQ_NODES[depId]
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
