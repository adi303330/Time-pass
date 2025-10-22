
export interface AnalysisResult {
  relationshipScore: number;
  relationshipType: 'Romantic Interest' | 'Close Friend' | 'Acquaintance' | 'Professional' | 'Cold/Distant' | 'Conflict';
  detectedEmotions: string[];
  observations: string[];
  actionableAdvice: string;
}

export interface SmartReply {
  text: string;
  style: 'Flirty' | 'Friendly' | 'Apologetic' | 'Professional' | 'Empathetic' | 'Humorous' | 'Supportive';
  emoji: string;
}

export interface Template {
    id: string;
    title: string;
    preview: string;
    fullText: string;
}

export interface TemplateCategory {
  categoryId: string;
  title: string;
  templates: Template[];
}

export enum Screen {
  Splash,
  Analyzer,
  Results,
  Replies,
  Templates,
  About,
}
