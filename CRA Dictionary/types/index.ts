export type Level = 'beginner' | 'intermediate' | 'advanced';

export interface Term {
  id: string;
  abbr?: string;
  term: string;
  category: string;
  level: Level;
  plainEnglish: string;
  technical: string;
  analogy?: string;
}
