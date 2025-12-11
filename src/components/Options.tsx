
import type { Question } from "./Types"

type QuestionProps = {
    question: Question
}

function Options({question, dispatch, answer}: QuestionProps){
  const hasAnswered = answer !== null
return(
    <div className="options">
        {question.options.map((option, index) => (
          <button key={option} 
          disabled={hasAnswered}
          className={`btn btn-option ${index === answer ? 'answer': ""} ${hasAnswered ? index === question.correctOption ? "correct": "wrong": ""}`}  
          onClick={() => dispatch({type: 'newAnswer', payload: index})}>

            {option}
          </button>
        ))}
      </div>
)    
}

export default Options