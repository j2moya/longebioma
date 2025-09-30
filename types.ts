export interface Question {
  id: string;
  text: string;
}

export interface QuestionCategory {
  id: string;
  title: string;
  questions: Question[];
}
