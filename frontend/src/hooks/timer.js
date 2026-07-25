import {useState , useEffect} from 'react';

export const useTimerCountdown = (value) => {
    const [state , setState] = useState("running");
    const [time , setTime] = useState(value);

    useEffect(() => {
        setTime(value);
    }, [value]);

    useEffect(()=>{
        //pause
        if(state==="pause" || time===0){
            return
        }
        else if(state==="reset"){
            setTime(value);
            setState("running");
            return 
        }
        else if(state==="running"){
            const timer = setTimeout(()=>{
                setTime((prev)=>prev-1)
            },1000);
            return () => clearTimeout(timer);
        }

    },[time,state,value]);
    
    return [time,setState];

}