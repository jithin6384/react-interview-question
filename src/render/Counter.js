import React,{useState} from "react";

function Counter({render}) {

    const [counter, setCounter] = useState(0);

    return render({
        count: counter,
        increment: () => setCounter(prev => prev + 1)
    })
    //render is  a function
} 


export default Counter;