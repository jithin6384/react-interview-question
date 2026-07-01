import React from "react";

import ProductList from "./ProductList";
import CommentsFeed from "./CommentsFeed";

function App() {
   const products = [
    {
      id: 1,
      name: "Laptop",
      price: 75000,
    },
    {
      id: 2,
      name: "Mouse",
      price: 1500,
    },
    {
      id: 3,
      name: "Keyboard",
      price: 2500,
    },
    {
      id: 4,
      name: "Monitor",
      price: 18000,
    },
  ];

  return <>
    {/* <ProductList products={products} /> */}
    <CommentsFeed />
  </>
  
}

export default App;