import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function Header() {
  return (
    <div>
      <Navbar expand="lg" className="bg-dark ">
      <Container>
        <img src="https://cdn.pixabay.com/photo/2025/08/28/14/35/shopping-9802185_1280.png" alt="" width={"50px"}className='mx-2' />
        <Navbar.Brand className='text-light' href="/">SHOPNSHOP</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link className='text-light'  href="/">Home</Nav.Link>
            <Nav.Link className='text-light'  href="/products">All Products</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header