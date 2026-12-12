import { LINEAR_ALGEBRA_LEAN_GUIDES } from './linearAlgebra'
import { LEAN_PREREQ_NODES } from './prereqNodes'
import type { LeanPrereqNode, LeanQuestionGuide } from './types'

export type { LeanPrereqNode, LeanQuestionGuide, LeanRequirement, QuestionPiece } from './types'

export const ALL_LEAN_GUIDES: Record<string, LeanQuestionGuide> = {
  ...LINEAR_ALGEBRA_LEAN_GUIDES,
}

export function getLeanGuideForQuestion(questionId: string): LeanQuestionGuide | undefined {
  return ALL_LEAN_GUIDES[questionId]
}

export function getLeanPrereqNode(nodeId: string): LeanPrereqNode | undefined {
  return LEAN_PREREQ_NODES[nodeId]
}
