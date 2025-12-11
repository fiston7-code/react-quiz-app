export type Question = {
  id: number;
  question: string;
  options: string[];
  correctOption: number;
  points: number;
};

export type State = {
  questions: Question[];
  status: "loading" | "error" | "ready" | "active" | "finish";
  index: number
  answer: null
  points: number
  highscore: number
  secondsRemaining: number
};

export type Action =
  | { type: "dataReceived"; payload: Question[] }
  | { type: "dataFailed" }
  | { type: "start" };
