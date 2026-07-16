import React,{useRef} from "react"

const Count = function(){
   const ref = useRef(0);

   console.log("ref count", ref.current)


   return <div>
        <h2>The ref count is {ref.current++ } </h2>
   </div>
}


export default React.memo(Count);