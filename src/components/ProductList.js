import React, { useEffect, useState } from "react";

function ProductList() {
  const [products, setProducts] = useState([]);

  // Fetch data when component loads
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())   // convert response to JSON
      .then((data) => {
        console.log(data);        // check data in console
        setProducts(data);        // store data in state
      });
  }, []);

  return (                                          
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ccc",
            margin: "10px",
            padding: "10px",
            width: "250px"
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{ width: "100px", height: "100px" }}
          />
          <h4>{product.title}</h4>
          <p>₹ {product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;