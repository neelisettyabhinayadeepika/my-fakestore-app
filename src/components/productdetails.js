import{useState, useEffect} from "react";
import {useParams} from "react-router-dom";
 function ProductDetails(){
    const{id}=useParams();
    const [Product,setProduct]=useState(null);
    

 
useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);
 
  return <div>{Product && Product.title}</div>;
}
 

