import { LINEAR_ALGEBRA_LEAN_GUIDES } from './linearAlgebra'
import { CALCULUS_LEAN_GUIDES } from './calculus'
import { PROB1_LEAN_GUIDES } from './prob1'
import { PROB2_LEAN_GUIDES } from './prob2'
import { DSA_LEAN_GUIDES } from './dsa'
import { AI_LOGIC_LEAN_GUIDES } from './aiLogic'
import { DBMS_LEAN_GUIDES } from './dbms'
import { ML_GA_LEAN_GUIDES } from './mlGa'

import { LEAN_PREREQ_NODES } from './prereqNodes'
import { LA_PREREQ_NODES } from './nodes/laNodes'
import { CALC_PREREQ_NODES } from './nodes/calcNodes'
import { PROB1_PREREQ_NODES } from './nodes/prob1Nodes'
import { PROB2_PREREQ_NODES } from './nodes/prob2Nodes'
import { DSA_PREREQ_NODES } from './nodes/dsaNodes'
import { AI_PREREQ_NODES } from './nodes/aiNodes'
import { DBMS_PREREQ_NODES } from './nodes/dbmsNodes'
import { ML_GA_PREREQ_NODES } from './nodes/mlGaNodes'

import type { LeanPrereqNode, LeanQuestionGuide } from './types'

export type { LeanPrereqNode, LeanQuestionGuide, LeanRequirement, QuestionPiece } from './types'

export const ALL_LEAN_GUIDES: Record<string, LeanQuestionGuide> = {
  ...LINEAR_ALGEBRA_LEAN_GUIDES,
  ...CALCULUS_LEAN_GUIDES,
  ...PROB1_LEAN_GUIDES,
  ...PROB2_LEAN_GUIDES,
  ...DSA_LEAN_GUIDES,
  ...AI_LOGIC_LEAN_GUIDES,
  ...DBMS_LEAN_GUIDES,
  ...ML_GA_LEAN_GUIDES,
}

export const ALL_LEAN_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  ...LEAN_PREREQ_NODES,
  ...LA_PREREQ_NODES,
  ...CALC_PREREQ_NODES,
  ...PROB1_PREREQ_NODES,
  ...PROB2_PREREQ_NODES,
  ...DSA_PREREQ_NODES,
  ...AI_PREREQ_NODES,
  ...DBMS_PREREQ_NODES,
  ...ML_GA_PREREQ_NODES,
}

export function getLeanGuideForQuestion(questionId: string): LeanQuestionGuide | undefined {
  return ALL_LEAN_GUIDES[questionId]
}

export function getLeanPrereqNode(nodeId: string): LeanPrereqNode | undefined {
  return ALL_LEAN_PREREQ_NODES[nodeId]
}
