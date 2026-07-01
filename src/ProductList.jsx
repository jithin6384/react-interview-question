import React, { useState, useMemo } from "react";

const ProductList = ({ products }) => {
  const [selected, setSelected] = useState([]);

  const totalPrice = useMemo(products.reduce((sum, p) => {
    console.log("calculating...");
    return sum + p.price;
  }, 0), [products]);

  const handleSelect = (p) => {
    selected.push(p.id);
    setSelected(selected);
  };

  return (
    <div>
      <h3>Total: {totalPrice}</h3>

      {products.map((p, index) => (
        <div key={index}>
          <span>{p.name}</span>

          <button onClick={() => handleSelect(p)}>
            Select
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;