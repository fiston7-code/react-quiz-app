import type {  Action } from "./Types"


type StartScreenProps = {
    numQuestions: number
    dispatch: React.Dispatch<Action>
}

function StartScreen({numQuestions, dispatch }: StartScreenProps){
    return(
        <div className="start">
            <h2>Welcome to The React Quiz!</h2>
            <h3>{numQuestions} questions to test your React mastery</h3>
            <button className="btn btn-ui" onClick={() => dispatch({type: "start"})}>let's start</button>

        </div>
    )
}

export default StartScreen