import Options from "./Options";
import type { Question , State} from "./Types";

type QuestionProps = {
  question: Question;
  dispatch: State;
  answer: State;

};

function Question({ question, dispatch, answer }: QuestionProps) {
  return (
    <div className="question">
      <h4>{question.question}</h4>
      <Options question={question} dispatch={dispatch} answer={answer}/>
      
    </div>
  );
}

export default Question;
