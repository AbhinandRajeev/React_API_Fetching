import React from "react";
import { Link } from "react-router-dom";

function Card({ products }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center", 
      }}
    >
      {products.map((items) => (
        <Link
          key={items.id}
          to={`/ViewProducts/${items.id}`}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <div
            className="card"
            style={{
              width: "300px",
              height: "400px",
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <h3 style={{ fontSize: "1.2rem", textAlign: "center" }}>
              {items.title}
            </h3>
            <img
              src={items.thumbnail}
              alt={items.title}
              style={{
                maxWidth: "100%",
                maxHeight: "250px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
          </div>
        </Link>
      ))}
    </div>
  );
}

export default Card;
