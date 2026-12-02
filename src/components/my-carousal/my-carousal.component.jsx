import React from 'react'
import Carousel from 'react-bootstrap/Carousel'
import Slide1 from '../../assets/img/carousal/slide1.webp'
import Slide2 from '../../assets/img/carousal/slide2.webp'
import Slide3 from '../../assets/img/carousal/slide3.webp'

import './my-carousal.style.css'
const MyCarousal = () => {
  return (
    <div id="home">
      <Carousel controls={false} indicators interval={5000} pause="hover" fade>
        <Carousel.Item>
          <img className="d-block w-100 custom-img" src={Slide1} alt="Cloud architecture and Azure infrastructure showcase" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100 custom-img" src={Slide2} alt="DevOps automation and CI/CD pipelines showcase" loading="lazy" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100 custom-img" src={Slide3} alt="FinOps governance and enterprise cloud security showcase" loading="lazy" />
        </Carousel.Item>
      </Carousel>
    </div>
  )
}

export default MyCarousal;
