import React, {useState,useEffect } from 'react'
import { Col,Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
function Allproducts() {
//1.define url
const baseUrl='https://dummyjson.com/products'
//4.create state for holding products
const[products,setProducts]=useState([])

//2.define a function fetch data from url
const getData=async()=>{
  const response= await fetch(baseUrl)
  console.log(response);
  const productdata=await response.json()
  console.log(productdata.products);//array of products
  setProducts(productdata.products)
}
//3.call the api function
useEffect(()=>{
  getData()
},[])
  return (
    <div>
      <section className='bg-dark text-light'>
        <h1 className='text-center p-5'>All Products</h1>
        <Row className='p-5 bg-dark '>
          {
            products.length>0?
            products.map((item)=>(
 <Col>
           <Link to={`/viewProducts/${item.id}`} style={{textDecoration:'none'}}>
           <Card style={{ width: '18rem' }} className='text-center border-black '>
      <Card.Img variant="top" src={item.thumbnail} />
      <Card.Body>
        <Card.Title>{item.title}</Card.Title>
      <Card.Body>{item.price}</Card.Body>
        <Button variant="primary">Buy Now</Button>
      </Card.Body>
    </Card>
           </Link>
          </Col>
            )):"Empty"
          }
         
        </Row>
      </section>
    </div>
  )
}

export default Allproducts