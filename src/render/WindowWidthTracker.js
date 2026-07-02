import React, {useState, useEffect} from "react";


function WindowWidthTracker({render}){
   
    const [windowSize, setWindowSize] = useState(window.innerWidth);

    useEffect(() => {

        const handleResize = function() {
            setWindowSize(window.innerWidth);
        }

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, [])


    return render(windowSize)
}

export default WindowWidthTracker;
