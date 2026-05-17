// Pure data contracts for the rule engine POC.
// "LLM extracts, rules decide" — the LLM produces ExtractionFlags;
// this engine deterministically maps flags to a VerdictResult.

export type FlagValue = boolean | string | number | string[] | null;

export type ExtractionFlags = Record<string, FlagValue>;

export const VERDICTS = [
  "blocked",
  "needs-attention",
  "ready-to-progress",
  "unknown",
] as const;

export type Verdict = (typeof VERDICTS)[number];

export interface Condition {
  flag: string;
  eq?: FlagValue;
  ne?: FlagValue;
  gt?: number;
  lt?: number;
  in?: FlagValue[];
  regex?: string;
  exists?: boolean;
}

export interface WhenClause {
  all?: Condition[];
  any?: Condition[];
  not?: Condition[];
}

export interface ThenClause {
  verdict: Verdict;
  weight: number;
  actions: string[];
}

export interface Rule {
  id: string;
  description: string;
  stage?: string;
  priority: number;
  when: WhenClause;
  then: ThenClause;
  tags?: string[];
}

export interface LoadedRule extends Rule {
  hash: string;
  sourceFile: string;
  sourceIndex: number;
}

export interface ConditionResult {
  condition: Condition;
  matched: boolean;
  observed: FlagValue | undefined;
  reason?: string;
}

export interface RuleEvaluation {
  rule: LoadedRule;
  matched: boolean;
  conditions: ConditionResult[];
  contribution?: {
    verdict: Verdict;
    weight: number;
    actions: string[];
  };
}

export type WeightedTally = Record<Verdict, number>;

export interface VerdictResult {
  verdict: Verdict;
  weightedTally: WeightedTally;
  actions: string[];
  evaluations: RuleEvaluation[];
  rulesetHash: string;
  flagsHash: string;
  engineVersion: string;
}
