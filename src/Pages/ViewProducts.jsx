import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";

function ViewProducts() {
  const { id } = useParams();
  const baseurl = `https://dummyjson.com/products/${id}`;
  const [productDetails, setProductDetails] = useState({});

  const fetchProducts = async () => {
    try {
      const response = await fetch(baseurl);
      const data = await response.json();
      setProductDetails(data);
    } catch (error) {
      console.log("Error: " + error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Container fluid className="m-0 p-0" style={{ backgroundColor: "#fff" }}>
      <Row className="align-items-center g-0">
        
        <Col md={6} className="d-flex justify-content-center align-items-center p-5">
          <img
            src={productDetails.thumbnail}
            alt={productDetails.title}
            className="img-fluid"
            style={{ maxHeight: "500px", objectFit: "contain", width: "100%" }}
          />
        </Col>

        
        <Col md={6} className="p-5 text-center text-md-start">
          <h2
            style={{
              fontWeight: "bold",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            {productDetails.title}
          </h2>

          <p
            style={{
              fontSize: "0.95rem",
              color: "#555",
              marginBottom: "20px",
              lineHeight: "1.6",
            }}
          >
            {productDetails.description}
          </p>

          <h3 style={{ fontWeight: "bold", marginBottom: "30px" }}>
            ${productDetails.price}
          </h3>

          <div className="d-flex gap-3 justify-content-center justify-content-md-start">
            <Button
              variant="dark"
              style={{
                borderRadius: "4px",
                padding: "10px 20px",
                fontSize: "0.9rem",
              }}
            >
              Add To Wishlist
            </Button>
            <Button
              variant="dark"
              style={{
                borderRadius: "4px",
                padding: "10px 20px",
                fontSize: "0.9rem",
              }}
            >
              Add To Cart
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ViewProducts;
