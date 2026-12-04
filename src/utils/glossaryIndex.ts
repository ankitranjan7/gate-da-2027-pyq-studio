import type { ChapterData, GlossaryTerm, PracticeQuestion } from '../types/curriculum'
import type { SubjectTrackId, SubjectTrackMeta } from '../data/subjectTracks'
import { FOUNDATIONAL_TERMS } from '../data/foundationalTerms'

export type GlossaryCategory =
  | 'Foundations'
  | 'Calculus'
  | 'Probability & Stats'
  | 'Linear Algebra'
  | 'Python & DSA'
  | 'AI & Logic'
  | 'DBMS & DW'
  | 'Machine Learning'
  | 'General Aptitude'

export interface IndexedGlossaryTerm extends GlossaryTerm {
  uid: string
  category: GlossaryCategory
  source: 'foundation' | 'chapter'
  chapterId?: string
  chapterTitle?: string
  trackShort?: string
}

const TRACK_TO_CATEGORY: Record<SubjectTrackId, GlossaryCategory> = {
  calc: 'Calculus',
  prob: 'Probability & Stats',
  la: 'Linear Algebra',
  dsa: 'Python & DSA',
  ai: 'AI & Logic',
  dbms: 'DBMS & DW',
  ml: 'Machine Learning',
  ga: 'General Aptitude',
}

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  'Foundations',
  'Calculus',
  'Probability & Stats',
  'Linear Algebra',
  'Python & DSA',
  'AI & Logic',
  'DBMS & DW',
  'Machine Learning',
  'General Aptitude',
]

function normalizeKey(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
}

export interface GlossaryIndex {
  allTerms: IndexedGlossaryTerm[]
  foundationTerms: IndexedGlossaryTerm[]
  byNormalizedName: Map<string, IndexedGlossaryTerm>
}

export function buildGlossaryIndex(
  allChaptersOrdered: Array<{
    chapter: ChapterData
    track: SubjectTrackMeta
    trackChapterNumber: number
  }>
): GlossaryIndex {
  const foundationTerms: IndexedGlossaryTerm[] = FOUNDATIONAL_TERMS.map((t, idx) => ({
    ...t,
    uid: t.id || `foundation-${idx}`,
    category: 'Foundations',
    source: 'foundation',
  }))

  const chapterTerms: IndexedGlossaryTerm[] = []
  for (const { chapter, track } of allChaptersOrdered) {
    const fallbackCat = TRACK_TO_CATEGORY[track.id]
    chapter.glossary.forEach((t, idx) => {
      chapterTerms.push({
        ...t,
        uid: t.id || `${chapter.id}-g-${idx}`,
        category: t.category || fallbackCat,
        source: 'chapter',
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        trackShort: track.shortTitle,
      })
    })
  }

  const allTerms = [...foundationTerms, ...chapterTerms]
  const byNormalizedName = new Map<string, IndexedGlossaryTerm>()

  // Insert chapter terms first, then let foundational terms win exact collisions
  // so prerequisite clicks like "Poisson Distribution" or "Central Limit Theorem (CLT)"
  // always land on the rock-bottom zero-prerequisite explanation!
  for (const t of chapterTerms) {
    const k = normalizeKey(t.term)
    if (!byNormalizedName.has(k)) byNormalizedName.set(k, t)
  }
  for (const t of foundationTerms) {
    byNormalizedName.set(normalizeKey(t.term), t)
  }

  return { allTerms, foundationTerms, byNormalizedName }
}

export function lookupGlossaryTerm(
  name: string,
  index: GlossaryIndex,
  preferChapterId?: string
): IndexedGlossaryTerm | undefined {
  const norm = normalizeKey(name)
  if (!norm) return undefined

  // Prefer foundation exact match first
  const foundationExact = index.foundationTerms.find((t) => normalizeKey(t.term) === norm)
  if (foundationExact) return foundationExact

  if (preferChapterId) {
    const chapterMatch = index.allTerms.find(
      (t) => t.chapterId === preferChapterId && normalizeKey(t.term) === norm
    )
    if (chapterMatch) return chapterMatch
  }

  const exact = index.byNormalizedName.get(norm)
  if (exact) return exact

  // Friendly prefix / substring fallback
  return (
    index.foundationTerms.find((t) => normalizeKey(t.term).includes(norm)) ||
    index.allTerms.find((t) => normalizeKey(t.term).includes(norm))
  )
}

const FOUNDATION_TRIGGERS: Array<{ id: string; regex: RegExp }> = [
  { id: 'f-poisson', regex: /\bpoisson\b/i },
  { id: 'f-clt', regex: /\bcentral limit theorem\b|\bclt\b/i },
  { id: 'f-normal-bell', regex: /\bnormal\b|\\mathcal\{N\}|\\Phi\(/i },
  { id: 'f-pmf', regex: /\bpmf\b|probability mass/i },
  { id: 'f-pdf', regex: /\bpdf\b|probability density/i },
  { id: 'f-cdf', regex: /\bcdf\b|cumulative distribution|P\([A-Z]_?n?\s*\\le/i },
  { id: 'f-distribution', regex: /\bdistribution\b|\\sim\s*\\text/i },
  { id: 'f-random-variable', regex: /\brandom variable\b|\bpoisson\b|\bbinomial\b|\bclt\b/i },
  { id: 'f-mean-var-std', regex: /\bvariance\b|\bstandard deviation\b|\bexpected value\b|\\sigma\^2/i },
  { id: 'f-iid', regex: /\bi\.?i\.?d\.?\b|\bindependent\b/i },
  { id: 'f-binomial', regex: /\bbinomial\b|\\binom\{/i },
  { id: 'f-conditional-prob', regex: /\bbayes\b|\bconditional probability\b|\\mid/i },
  { id: 'f-summation', regex: /\\sum_\{/i },
  { id: 'f-factorial', regex: /\bk!|\bn!|\bfactorial\b/i },
  { id: 'f-euler-exp', regex: /e\^\{?-|\\exp\(/i },
  { id: 'f-eigen', regex: /\beigenvalue|\beigenvector/i },
  { id: 'f-matrix-transform', regex: /\bmatrix\b|\brank\b|\bnull space\b|\bdet\(/i },
  { id: 'f-vector-dot', regex: /\bdot product\b|\borthogonal\b|\bnorm\b/i },
  { id: 'f-python-ref', regex: /\bnonlocal\b|\bclosure\b|\bmutable\b|\baliasing\b|def\s+\w+/i },
  { id: 'f-big-o', regex: /\bO\(|\b\\Theta\(|\b\\Omega\(|\btime complexity\b/i },
  { id: 'f-gradient-descent', regex: /\bgradient\b|\bderivative\b|\bconvex\b/i },
]

/**
 * Returns the chapter's own detailed terms PLUS every relevant rock-bottom
 * foundational term (both explicitly linked via prerequisiteTerms and auto-detected
 * from the active PYQ's stem & solution).
 */
export function collectPyqDeepDiveTerms(
  chapter: ChapterData,
  question: PracticeQuestion,
  index: GlossaryIndex
): {
  chapterTerms: IndexedGlossaryTerm[]
  pyqFoundations: IndexedGlossaryTerm[]
} {
  const chapterTerms = index.allTerms.filter((t) => t.chapterId === chapter.id)

  const pyqHaystack = [
    question.stem,
    question.triggerHint,
    question.directShortcutUsed,
    question.intuitiveSolution.join(' '),
    ...(question.options || []).map((o) => `${o.text} ${o.whyTrueOrFalse}`),
  ].join(' ')

  const foundIds = new Set<string>()
  const foundationById = new Map(index.foundationTerms.map((f) => [f.uid, f]))

  // 1. Auto-detect foundational building blocks mentioned in THIS specific PYQ & its solution
  for (const rule of FOUNDATION_TRIGGERS) {
    if (rule.regex.test(pyqHaystack)) {
      foundIds.add(rule.id)
    }
  }

  // 2. Include transitive prerequisite foundations of detected foundations & chapter glossary
  const queue = Array.from(foundIds)
  for (const ct of chapterTerms) {
    for (const pName of ct.prerequisiteTerms || []) {
      const resolved = lookupGlossaryTerm(pName, index)
      if (resolved && resolved.source === 'foundation' && !foundIds.has(resolved.uid)) {
        foundIds.add(resolved.uid)
        queue.push(resolved.uid)
      }
    }
  }

  while (queue.length > 0) {
    const id = queue.shift()!
    const term = foundationById.get(id)
    if (!term) continue
    for (const pName of term.prerequisiteTerms || []) {
      const resolved = lookupGlossaryTerm(pName, index)
      if (resolved && resolved.source === 'foundation' && !foundIds.has(resolved.uid)) {
        foundIds.add(resolved.uid)
        queue.push(resolved.uid)
      }
    }
  }

  // Keep foundational terms in pedagogical bottom-up order (same order as FOUNDATIONAL_TERMS)
  const pyqFoundations = index.foundationTerms.filter((f) => foundIds.has(f.uid))

  return { chapterTerms, pyqFoundations }
}
