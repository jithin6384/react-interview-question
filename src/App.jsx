import React, {useState, useEffect} from "react";
import "./App.css"


function App(){
    //https://dummyjson.com/recipes/search?q=margherita
    const [value, setValue] = useState("");
    const [results, setResults] = useState([]);
    const [showSearch, setShowSearch] = useState(false);
    const [cache, setCache] = useState({});
    
    const fetchData = async (input) => {
      console.log(input)
      if(cache[input]){
        setResults(cache[input])
        return;
      }
      const data = await fetch(`https://dummyjson.com/recipes/search?q=${input}`);
      const searchResults = await data.json();

      console.log("search Results ", searchResults);
      setResults(searchResults?.recipes);
      setCache(prev => ({...prev, [input]: searchResults?.recipes}))

    }

    useEffect(() => {

     const timer = setTimeout(() => {
      (value && fetchData(value))
    }, 300);

    return () => {
       clearTimeout(timer);
     }
    },[value])
   
   return <div className="App">
            <h1>Autocomplete Search Bar</h1>
            <div className="search-container">
            <div>
               <input type="text" className="search-input" 
               onChange={e => setValue(e.target.value)} value={value}
               onFocus={() => setShowSearch(true)}
               onBlur={() => setShowSearch(false)}
               />
            </div>
            {
              (results.length > 0 && showSearch ) &&  <div className="search-results">
                    {results.map((res) => (<span className="search" key={res.id}>
                            {res.name}
                    </span>))}

                </div>
            }
            </div>
      </div>

}


export default App;