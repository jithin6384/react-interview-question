import React, {useState} from "react";
import Count from "./Count";

export default function ReactMemo(){
    const [count, setCount] = useState(0);

    return <div>
         <p>Count: {count}</p>
         <button onClick={() => setCount(prev => prev +1 )} > 
            Increment
         </button>
        
         <Count />
    </div>
}