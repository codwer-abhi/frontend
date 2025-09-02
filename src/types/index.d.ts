export interface AppUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: string;
} 

import { QuestionStatus } from './enums';

export interface Question {
  id: number;
  text: string;
  fillInTheBlankText?: string[];
  options: {
    label: string;
    text: string;
  }[];
  explanation?: string;
}

export interface QuestionState {
  question: Question;
  status: QuestionStatus;
  selectedOptionIndex: number | null;
  isBookmarked: boolean;
}
