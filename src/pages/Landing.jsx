import React from 'react'
import { Col,Row,Button } from 'react-bootstrap';
import Carousel from 'react-bootstrap/Carousel';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <div>
<Carousel>
      <Carousel.Item>
       <img
            className="d-block w-100 "
            src="https://cdn.pixabay.com/photo/2018/12/05/20/10/mannequin-3858615_1280.jpg"
            alt="First slide"
          />
    
      </Carousel.Item>
      <Carousel.Item>
    <img
            className="d-block w-100"
            src="https://cdn.pixabay.com/photo/2019/02/10/15/09/clothes-3987460_1280.jpg"
            alt="First slide"
          />
    
      </Carousel.Item>
      <Carousel.Item>
    <img
            className="d-block w-100"
            src="https://cdn.pixabay.com/photo/2016/11/22/19/08/hangers-1850082_1280.jpg"
            alt="First slide"
          />
        <Carousel.Caption>
          
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    <Row className='bg-black text-light'>
      <Col>
      <img src="https://t3.ftcdn.net/jpg/03/20/68/66/360_F_320686681_Ur6vdYQgDC9WiijiVfxlRyQffxOgfeFz.jpg" alt="" width={'500px'} height={'300px'} />
      </Col>
      <Col className='p-5'>
      <h1>Shop now</h1>
      <h5>Shop smart,Live better</h5>
      <Link to={'/products'}>
      <Button>Get started</Button>
      </Link>
      
      </Col>
    </Row>
    </div>
  )
}

export default Landing