export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ThreatInfo {
  id: string;
  title: string;
  description: string;
  examples: string[];
  prevention: string[];
  icon: string;
}

export interface PhishingEmail {
  id: number;
  subject: string;
  sender: string;
  body: string;
  isPhishing: boolean;
  redFlags: string[];
}
