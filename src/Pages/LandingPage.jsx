import React from "react";
import { Button } from "react-bootstrap";
import banner1 from "../assets/images/banner1.jpg"; 
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div
  style={{
    backgroundImage: `url(${banner1})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    width: "100%",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    color: "white",
  }}
>
  <h1 style={{ fontSize: "3rem", fontWeight: "bold", marginBottom: "20px" }}>
    Welcome to Shopsy
  </h1>
  <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
    Your one-stop shop for amazing products
  </p>

  <div style={{ display: "flex", justifyContent: "center" }}>

    <Link to={`/Products/`}>
      <Button
      variant="primary"
      style={{
        padding: "8px 20px",
        fontSize: "1rem",
        borderRadius: "25px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
      }}
    >
      View Products
    </Button>
    </Link>
    
  </div>
</div>

  );
}

export default LandingPage;
