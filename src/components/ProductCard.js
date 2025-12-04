import React from "react";

export default function ProductCard({ title, image, price, link }) {
  return (
    <div style={{
      border: "1px solid #eee",
      padding: "16px",
      borderRadius: "8px",
      width: "250px",
    }}>
      <img src={image} alt={title} style={{ width: "100%", borderRadius: "8px" }} />
      <h3>{title}</h3>
      <p style={{ fontWeight: "bold", fontSize: "1.2rem" }}>{price}</p>
      <a 
        href={link} 
        style={{
          display: "block",
          padding: "10px",
          background: "#0070f3",
          color: "#fff",
          borderRadius: "8px",
          marginTop: "10px",
          textAlign: "center"
        }}
        target="_blank"
        rel="noopener noreferrer"
      >
        View on Amazon
      </a>
    </div>
  );
}
