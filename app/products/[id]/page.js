"use client";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../../../context/CartContext";

export default function ProductDetails({ params }) {
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`/api/products/${params.id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [params.id]);

  if (!product) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <img src={product.image} className="h-60 w-full object-cover" />
      <h1 className="text-2xl font-bold mt-4">{product.name}</h1>
      <p className="text-xl font-semibold mt-2">₹{product.price}</p>
      <p className="mt-4">{product.description}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-6 bg-green-600 text-white px-4 py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}
