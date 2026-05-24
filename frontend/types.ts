export enum SeverityLevel {
  NoDR = 0,
  Mild = 1,
  Moderate = 2,
  Severe = 3,
  Proliferative = 4,
}

export interface AnalysisResult {
  severity: SeverityLevel;
  confidence: number;
  findings: string[];
  recommendation: string;
  rawText?: string; // For the markdown report style
}

export interface AnalysisState {
  status: 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error';
  imagePreview: string | null;
  result: AnalysisResult | null;
  error: string | null;
}

export interface HistoryItem {
  id: string;
  date: string;
  image: string;
  severity: SeverityLevel;
}

export type PageType = 'login' | 'home' | 'prediction' | 'heatmap' | 'history' | 'contact' | 'about' | 'profile' | 'dashboard';

export type ThemeType = 'midnight' | 'clinical' | 'forest';