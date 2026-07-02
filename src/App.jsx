import React from "react";
// import MouseTracker from "./mouseTracker";
import Counter from "./render/Counter";
import WindowWidthTracker from "./render/WindowWidthTracker";
function App() {
     console.log("hello")

  return <>
    <div>
      <h1>Welcome to code with me</h1>
       <div style={{height: '100vh'}}>
           <WindowWidthTracker 
           render={(windowsize) => (<h2> the window size is {windowsize}</h2>)} />
       </div>
      </div>
  </>
  
}
//render = {function(obj => {x: 0, y: 0})}
// we are defining the function
// function render(position) {
// return (<h2> x and y </h2>)
//                  }
//
//<MouseTracker render={({x,y}) => (<h2>the mouse position is ({x}, {y})</h2>)} />
// const position = {x: 0, y: 0} 

 {/* <Counter 
      render={({count, increment}) => (<button onClick={() => increment()}> {count}</button>)}
       /> */}

export default App;