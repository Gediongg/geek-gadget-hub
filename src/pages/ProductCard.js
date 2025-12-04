import React, { useEffect, useState } from "react";
import { getProducts } from "../api/wp";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Amazon Products</h1>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px"
      }}>
        {products.map((p) => (
          <ProductCard
            key={p.ID}
            title={p.title}
            image={p.image}
            price={p.price}
            link={p.url}
          />
        ))}
      </div>
    </div>
  );
}
