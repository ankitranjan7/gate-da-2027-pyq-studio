import React, { useRef, useState } from 'react'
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
  X,
} from 'lucide-react'

export const LeanGuideView: React.FC = () => {
  const entry = LINEAR_ALGEBRA_LEAN_QUESTIONS[0]
  const q = entry.question

  const [selectedOpt, setSelectedOpt] = useState<'A' | 'B' | 'C' | 'D' | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [checkedReqs, setCheckedReqs] = useState<Record<string, boolean>>({})
  /** Recursive drill-down stack of prerequisite node IDs (bottom -> top) */
  const [prereqStack, setPrereqStack] = useState<string[]>([])
  const [showSolution, setShowSolution] = useState(false)
  const unpackRef = useRef<HTMLDivElement>(null)

  const currentPrereqId = prereqStack.length > 0 ? prereqStack[prereqStack.length - 1] : null
  const currentPrereq: LeanPrereqNode | null = currentPrereqId
    ? LA_Q1_PREREQ_NODES[currentPrereqId] || null
    : null

  const scrollToUnpack = () => {
    window.requestAnimationFrame(() => {
      unpackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    })
  }

  const openPrereqRoot = (nodeId: string) => {
    setPrereqStack([nodeId])
    scrollToUnpack()
  }

  const pushPrereq = (nodeId: string) => {
    setPrereqStack((prev) => {
      const existingIdx = prev.indexOf(nodeId)
      if (existingIdx !== -1) return prev.slice(0, existingIdx + 1)
      return [...prev, nodeId]
    })
    scrollToUnpack()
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

  const isCorrect = submitted && selectedOpt !== null && Boolean(q.correctOptions?.includes(selectedOpt))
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
            No Fluff: Exact Prerequisites (Recursive to Level 0) → Full Solution
          </h1>
        </div>
        <div className="text-xs font-mono s-text-muted shrink-0">
          Checklist: {reqsDoneCount} / {entry.requirements.length} ready
        </div>
      </header>

      {/* =====================================================================
          BLOCK 1: THE QUESTION (SOLVE FIRST)
         ===================================================================== */}
      <section className="rounded-2xl border s-surface p-4 sm:p-6 space-y-4 min-w-0 overflow-x-clip">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b s-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full border s-pill-accent text-[11px] font-bold uppercase tracking-wider">
              Question 1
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
          BLOCK 2: EXACT THINGS YOU NEED TO KNOW (WITH RECURSIVE DRILL-DOWN)
         ===================================================================== */}
      <section className="space-y-3.5 min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-2 px-0.5">
          <div>
            <h2
              className="text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--accent-text)' }}
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>What You Need to Know to Solve This Question (4 Things Only)</span>
            </h2>
            <p className="text-xs s-text-muted mt-0.5">
              Don&apos;t recognize a term inside any box? Click its yellow chip to unpack it
              recursively all the way down to Level 0 basics.
            </p>
          </div>
        </div>

        {/* Recursive Unpack Drawer (Appears right here when user clicks ANY prerequisite chip!) */}
        {currentPrereq && (
          <div
            ref={unpackRef}
            className="rounded-2xl border s-elevated p-4 sm:p-5 space-y-3.5 shadow-xl min-w-0 scroll-mt-16"
            style={{ borderColor: 'var(--formula-border)' }}
          >
            {/* Recursive Breadcrumb Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b s-border">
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
                          isCurrent ? 's-pill-formula border' : 's-text-secondary hover:s-text-primary'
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
                  title="Close unpack box"
                  className="p-1 rounded-lg border s-btn-ghost cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Active Unpacked Concept Body */}
            <div className="space-y-3">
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
                  ✓ Level 0 reached — zero deeper prerequisites needed! Click &ldquo;Up 1 Level&rdquo;
                  or close to return to Question 1.
                </div>
              )}
            </div>
          </div>
        )}

        {/* The 4 Direct Requirement Cards */}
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
                      const active = currentPrereqId === nid
                      return (
                        <button
                          key={nid}
                          type="button"
                          onClick={() => openPrereqRoot(nid)}
                          className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold cursor-pointer transition ${
                            active ? 's-pill-accent' : 's-pill-formula hover:opacity-90'
                          }`}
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
          BLOCK 3: STEP-BY-STEP SOLUTION (ZERO SKIPPED ALGEBRA)
         ===================================================================== */}
      {showSolution ? (
        <section className="rounded-2xl border s-surface p-4 sm:p-6 space-y-4 min-w-0 overflow-x-clip">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b s-border">
            <span className="px-2.5 py-0.5 rounded-full border s-pill-ok text-[11px] font-bold uppercase tracking-wider">
              Step-by-Step Solution (Zero Skipped Steps)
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
                  <MathText
                    text={step.replace(/^\*\*Step\s+\d+\s*[—–·:-]\s*/i, '**')}
                  />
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
            Read the 4 requirements above, try picking an option in Question 1, and click{' '}
            <strong>Check Answer</strong> (or <strong>Reveal Step-by-Step Solution</strong>).
          </div>
        </div>
      )}

      {/* Calibration Footer */}
      <footer className="rounded-xl border s-inset px-4 py-3 text-xs s-text-muted flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong>Calibration Pilot (Linear Algebra Q1 of 22):</strong> Try unpacking the recursive
          prerequisite chips and reading the solution. Once you&apos;re happy with this format, say
          the word and I&apos;ll add Question 2!
        </span>
      </footer>
    </div>
  )
}
