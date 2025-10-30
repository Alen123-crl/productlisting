import React, { useState } from 'react'
import {Button, Col, Row } from 'react-bootstrap'
import {useParams } from 'react-router-dom'
import { useEffect } from 'react'
function Viewproducts() {
  //1.get product id from the url
   const {id}=useParams()
   console.log(id);//params={id:'543}
   //1.define url
const baseUrl=`https://dummyjson.com/products/${id}`
 const[products,setProducts]=useState({})

const getData=async()=>{
  const response= await fetch(baseUrl)
  console.log(response);
  const productData=await response.json()
  console.log(productData);
  setProducts(productData)
  
}
useEffect(()=>{
  getData()
},[])

  return (
    <div>
      <Row className='text-center py-5'>
        <Col>
        <img src={products.thumbnail}alt="" />
        </Col>
        <Col>
        <h1>{products.title}</h1>
        <h2>{products.price}</h2>
        <p>{products.description}</p>
        <Row>
          <Col>
          <Button>Add To Wishlist</Button>
          </Col>
          <Col>  <Button>Add To Cart</Button></Col>
       
        </Row>
        </Col>
      </Row>
    </div>
  )
}

export default Viewproducts