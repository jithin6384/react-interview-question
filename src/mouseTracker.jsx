import React, {useState, useEffect} from 'react';

function MouseTracker({render}) {

    const [position, setPosition] = useState({x: 0, y: 0});

    useEffect(() => {
       const updatePosition = (e) => {
        setPosition({x: e.clientX, y: e.clientY})
       }

       window.addEventListener('mousemove', updatePosition);

       return () => {
        window.removeEventListener('mousemove', updatePosition);
       }
    },[])


    return (
        <div style={{height: '100vh'}}>
            {render(position)}
        </div>
    )
}

export default MouseTracker;