export interface LeanPrereqNode {
  id: string
  level: 0 | 1 | 2
  title: string
  symbol?: string
  /** Crisp, zero-fluff definition / rule */
  definition: string
  /** Exact formula or key rules to remember */
  formulaOrRules: string[]
  /** One tiny concrete example with real small numbers */
  miniExample: string
  /** Deeper prerequisite node IDs (empty = Level 0 rock-bottom basic!) */
  dependsOn: string[]
}

export interface QuestionPiece {
  /** Exact symbol or phrase copied straight from the question stem (left-to-right order) */
  piece: string
  /** Plain-English translation assuming zero prior knowledge */
  meaning: string
  /** Clickable prerequisite nodes if the reader wants to unpack this term deeper */
  unpackNodeIds?: string[]
}

export interface LeanRequirement {
  id: string
  label: string
  /** Exact fact/method needed for THIS question */
  whatYouNeed: string
  /** Concrete formula/rule used inside the solution */
  formulaLatex?: string
  /** One tiny numerical sanity example */
  tinyExample: string
  /** Clickable prerequisite nodes if the reader doesn't know an underlying term */
  prereqNodeIds: string[]
}

export interface LeanQuestionGuide {
  /** Exact PracticeQuestion.id from src/data/** */
  questionId: string
  /** Step 0: Left-to-right breakdown of every symbol & term in the question itself */
  questionBreakdown: QuestionPiece[]
  /** One-sentence plain-English translation of what we are actually solving for */
  whatWeAreSolvingFor: string
  /** Exact minimal list of things you must know to solve THIS question */
  requirements: LeanRequirement[]
  /** Reusable 3-line exam takeaways */
  takeaways: string[]
}
