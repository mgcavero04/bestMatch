export interface Profile {
  name: string;
  age: string;
  gender: string;
  occupation: string;
  hobbies: string;
  valuesAndBeliefs: string;
  lifeGoals: string;
  familyBackground: string;
  dealbreakers: string;
  habitsAndLifestyle: string;
}

export interface DimensionScore {
  dimension: string;
  score: number; // 0-100
  reasoning: string;
}

export interface CompatibilityTest {
  name: string;
  description: string;
  whatToLookFor: string;
}

export interface MatchResult {
  overallScore: number;
  summary: string;
  pros: string[];
  cons: string[];
  dimensions: DimensionScore[];
  longTermPotential: string;
  advice: string;
  improvementTips: string[];
  compatibilityTests: CompatibilityTest[];
}

export const INITIAL_PROFILE: Profile = {
  name: '',
  age: '',
  gender: '',
  occupation: '',
  hobbies: '',
  valuesAndBeliefs: '',
  lifeGoals: '',
  familyBackground: '',
  dealbreakers: '',
  habitsAndLifestyle: ''
};
