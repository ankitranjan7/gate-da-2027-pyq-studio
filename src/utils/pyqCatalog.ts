import type { ChapterData, ConceptBlock, PracticeQuestion } from '../types/curriculum'
import {
  SUBJECT_TRACKS,
  type SubjectTrackId,
  type SubjectTrackMeta,
} from '../data/subjectTracks'

export interface PyqHeadingEntry {
  chapter: ChapterData
  track: SubjectTrackMeta
  trackChapterNumber: number
  phase: 1 | 2
  /** Real GATE DA PYQs (Phase 1) or Exam-Grade Sleeping-Giant Anchor Questions (Phase 2) */
  anchorQuestions: PracticeQuestion[]
  /** Extra warmup + tricky variations for locking the "last 20%" */
  extraQuestions: PracticeQuestion[]
  /** Sleeping giant concepts in this heading (non-empty for Phase 2 headings) */
  sleepingGiantConcepts: ConceptBlock[]
}

export interface FlattenedPyqItem {
  question: PracticeQuestion
  chapter: ChapterData
  track: SubjectTrackMeta
  trackChapterNumber: number
  phase: 1 | 2
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'when', 'where',
  'what', 'which', 'then', 'than', 'have', 'does', 'will', 'each', 'both', 'only',
  'more', 'most', 'some', 'such', 'same', 'also', 'over', 'must', 'your', 'just',
  'using', 'given', 'find', 'value', 'true', 'false', 'following', 'statement',
  'statements', 'consider', 'suppose', 'let', 'are', 'not', 'all', 'can', 'one',
  'two', 'three', 'first', 'second', 'step', 'check', 'use', 'used', 'gate', 'mark',
  'marks', 'mcq', 'msq', 'nat', 'option', 'options', 'answer', 'correct', 'wrong',
])

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/[^a-z0-9_]+/g, ' '))
    .replace(/\\[a-z]+/g, (m) => ' ' + m.slice(1) + ' ')
    .replace(/[^a-z0-9_]+/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok))
}

/**
 * Matches a question to the exact 1–2 primary concept(s) inside its chapter that
 * directly unlock its solution, leaving the rest of the chapter's concepts as the
 * "Surrounding Concept Neighborhood" so nothing in the vicinity is left untouched.
 */
export function resolvePrimaryConceptIds(
  chapter: ChapterData,
  question: PracticeQuestion
): string[] {
  if (question.primaryConceptIds && question.primaryConceptIds.length > 0) {
    return question.primaryConceptIds
  }
  const concepts = chapter.concepts
  if (concepts.length === 0) return []
  if (concepts.length === 1) return [concepts[0].id]

  // Build document frequency across concepts in this chapter so distinctive domain terms dominate
  const conceptTokenSets = concepts.map((c) => {
    const titleTokens = tokenize(`${c.title} ${c.subtitle}`)
    const bodyTokens = tokenize(
      `${c.whyStudy} ${c.groundRules.join(' ')} ${c.theoremAndFormula.statement} ${c.theoremAndFormula.formulaLatex} ${c.theoremAndFormula.plainEnglishDecoding}`
    )
    const freq = new Map<string, number>()
    for (const t of titleTokens) freq.set(t, (freq.get(t) || 0) + 4)
    for (const t of bodyTokens) freq.set(t, (freq.get(t) || 0) + 1)
    return freq
  })

  const df = new Map<string, number>()
  for (const map of conceptTokenSets) {
    for (const tok of map.keys()) {
      df.set(tok, (df.get(tok) || 0) + 1)
    }
  }

  const qTextPrimary = `${question.triggerHint} ${question.directShortcutUsed} ${question.stem}`
  const qTextSupport = `${question.intuitiveSolution.join(' ')}`
  const qPrimaryTokens = tokenize(qTextPrimary)
  const qSupportTokens = tokenize(qTextSupport)

  const scored = concepts.map((concept, idx) => {
    const cMap = conceptTokenSets[idx]
    let score = 0
    for (const tok of qPrimaryTokens) {
      const weight = cMap.get(tok)
      if (weight) {
        const idf = Math.log(1 + concepts.length / (df.get(tok) || 1)) + 0.5
        score += Math.min(weight, 6) * idf * 1.6
      }
    }
    for (const tok of qSupportTokens) {
      const weight = cMap.get(tok)
      if (weight) {
        const idf = Math.log(1 + concepts.length / (df.get(tok) || 1)) + 0.5
        score += Math.min(weight, 4) * idf * 0.7
      }
    }
    // Slight preference for sleeping-giant concepts when matching a Phase 2 non-PYQ anchor
    if (question.tier !== 'pyq' && concept.priority === 'sleeping-giant') {
      score += 4
    }
    return { id: concept.id, score }
  })

  scored.sort((a, b) => b.score - a.score)

  const top = scored[0]
  if (!top || top.score <= 0) {
    return [concepts[0].id]
  }

  // Always keep at least 1 surrounding sibling concept if the chapter has 2+ concepts
  if (concepts.length >= 3 && scored[1] && scored[1].score >= top.score * 0.72) {
    return [top.id, scored[1].id]
  }
  return [top.id]
}

export function extractQuestionYear(q: PracticeQuestion): 2024 | 2025 | 2026 | undefined {
  if (q.year) return q.year
  const match = q.sourceLabel.match(/\b(2024|2025|2026)\b/)
  if (match) return Number(match[1]) as 2024 | 2025 | 2026
  return undefined
}

export function stripPreviewText(stem: string): string {
  // Turn fenced code blocks into a clean inline indicator and trim whitespace
  const withoutCode = stem
    .replace(/```[a-z]*\n([\s\S]*?)```/gi, (_m, code: string) => {
      const firstLine = code
        .split('\n')
        .map((l) => l.trim())
        .find((l) => l.length > 0)
      return firstLine ? ` \`${firstLine} …\`` : ' `[code snippet]`'
    })
    .replace(/\s+/g, ' ')
    .trim()
  if (withoutCode.length <= 155) return withoutCode
  let sliced = withoutCode.slice(0, 152).trimEnd()
  // Avoid cutting in the middle of a $...$ LaTeX span or `...` code span
  const dollarMatches = sliced.match(/(?<!\\)\$/g)
  if (dollarMatches && dollarMatches.length % 2 === 1) {
    const lastDollar = sliced.lastIndexOf('$')
    if (lastDollar > 20) sliced = sliced.slice(0, lastDollar).trimEnd()
  }
  const tickMatches = sliced.match(/`/g)
  if (tickMatches && tickMatches.length % 2 === 1) {
    const lastTick = sliced.lastIndexOf('`')
    if (lastTick > 20) sliced = sliced.slice(0, lastTick).trimEnd()
  }
  return sliced + '…'
}

export function getTodayDateKey(): string {
  const now = new Date()
  const yyyy = now.getFullYear()
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

/**
 * Builds the 2-Phase PYQ-Anchored Syllabus Sheet:
 * - Phase 1: All 51 syllabus headings with real GATE DA 2024–2026 PYQs (tier === 'pyq')
 * - Phase 2: All syllabus headings containing unasked/under-asked "Sleeping Giant" concepts,
 *   anchored by exam-grade tricky/warmup questions so Phase 2 is ALSO Question-First!
 */
export function buildPyqCatalog(chaptersById: Record<string, ChapterData>): {
  phase1Entries: PyqHeadingEntry[]
  phase2Entries: PyqHeadingEntry[]
  allChaptersOrdered: Array<{ chapter: ChapterData; track: SubjectTrackMeta; trackChapterNumber: number }>
  totals: {
    phase1PyqCount: number
    phase2AnchorCount: number
    totalConceptCount: number
    sleepingGiantConceptCount: number
    phase1HeadingCount: number
    phase2HeadingCount: number
  }
} {
  const phase1Entries: PyqHeadingEntry[] = []
  const phase2Entries: PyqHeadingEntry[] = []
  const allChaptersOrdered: Array<{
    chapter: ChapterData
    track: SubjectTrackMeta
    trackChapterNumber: number
  }> = []

  let phase1PyqCount = 0
  let phase2AnchorCount = 0
  let totalConceptCount = 0
  let sleepingGiantConceptCount = 0

  for (const track of SUBJECT_TRACKS) {
    for (const ref of track.chapters) {
      const chapter = chaptersById[ref.chapterId]
      if (!chapter) continue

      allChaptersOrdered.push({
        chapter,
        track,
        trackChapterNumber: ref.trackChapterNumber,
      })

      totalConceptCount += chapter.concepts.length
      const realPyqs = chapter.questions.filter((q) => q.tier === 'pyq')
      const nonPyqs = chapter.questions.filter((q) => q.tier !== 'pyq')
      const sleepingGiants = chapter.concepts.filter((c) => c.priority === 'sleeping-giant')
      sleepingGiantConceptCount += sleepingGiants.length

      if (realPyqs.length > 0) {
        phase1Entries.push({
          chapter,
          track,
          trackChapterNumber: ref.trackChapterNumber,
          phase: 1,
          anchorQuestions: realPyqs,
          extraQuestions: nonPyqs,
          sleepingGiantConcepts: sleepingGiants,
        })
        phase1PyqCount += realPyqs.length
      }

      if (sleepingGiants.length > 0 || realPyqs.length === 0) {
        // Anchor Phase 2 headings with exam-grade tricky questions first (or warmup if none)
        const trickyFirst = [
          ...nonPyqs.filter((q) => q.tier === 'tricky'),
          ...nonPyqs.filter((q) => q.tier === 'warmup'),
        ]
        // Filter to questions most relevant to sleeping giant concepts if the chapter also has Phase 1 PYQs
        let phase2Anchors = trickyFirst
        if (realPyqs.length > 0 && trickyFirst.length > 2) {
          const sgIds = new Set(sleepingGiants.map((c) => c.id))
          const matchedToSg = trickyFirst.filter((q) =>
            resolvePrimaryConceptIds(chapter, q).some((id) => sgIds.has(id))
          )
          phase2Anchors = matchedToSg.length > 0 ? matchedToSg : trickyFirst.slice(0, 2)
        }
        if (phase2Anchors.length === 0) {
          phase2Anchors = chapter.questions.slice(0, 2)
        }

        const anchorIdSet = new Set(phase2Anchors.map((q) => q.id))
        phase2Entries.push({
          chapter,
          track,
          trackChapterNumber: ref.trackChapterNumber,
          phase: 2,
          anchorQuestions: phase2Anchors,
          extraQuestions: chapter.questions.filter((q) => !anchorIdSet.has(q.id)),
          sleepingGiantConcepts: sleepingGiants,
        })
        phase2AnchorCount += phase2Anchors.length
      }
    }
  }

  return {
    phase1Entries,
    phase2Entries,
    allChaptersOrdered,
    totals: {
      phase1PyqCount,
      phase2AnchorCount,
      totalConceptCount,
      sleepingGiantConceptCount,
      phase1HeadingCount: phase1Entries.length,
      phase2HeadingCount: phase2Entries.length,
    },
  }
}

export function getSubjectLabel(trackId: SubjectTrackId): string {
  return SUBJECT_TRACKS.find((t) => t.id === trackId)?.shortTitle ?? trackId
}
