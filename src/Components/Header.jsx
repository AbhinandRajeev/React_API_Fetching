import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { FaHeart } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";

function Header() {
  return (
    <Navbar expand="lg" className="bg-dark">
      <Container>
        <Navbar.Brand href="#home" className='text-light'>Shopsy</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link href="#home" className='text-light'>Home</Nav.Link>
            <Nav.Link href="#link" className='text-light'>About</Nav.Link>
            <Nav.Link href="#link" className='text-light'>Contacts</Nav.Link>
          </Nav>

          <Nav className='text-light me-5'>
            <FaHeart className='fs-3' />
          </Nav>

          <Nav className='text-light'>
            <FaShoppingCart className='fs-3' />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
