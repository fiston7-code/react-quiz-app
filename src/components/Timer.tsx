import { useEffect } from "react";

type TimerProps ={
    dispatch: React.Dispatch<any>;
    secondsRemaining: number
    

}


function Timer({dispatch, secondsRemaining}: TimerProps) {
    const mins = Math.floor(secondsRemaining / 60);
    const seconds = secondsRemaining % 60;

    useEffect(()  => {
       const interval = setInterval( function(){
           dispatch({type: "tick"})

        }, 1000)
        return () => clearInterval(interval)
        
    }, [dispatch])
    return(
        <div className="timer">
        {mins < 10 && "0"} 
        {mins}:{seconds < 10 && "0"}
        {seconds}
        </div>
    )
}

export default Timer;