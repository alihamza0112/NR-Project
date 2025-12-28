
import React from 'react'
import aboutimage from "../images/about.png"

const About = () => {
  return (
    <div id='about'>
      <div className='about-image'>
        <img src={aboutimage} alt=' '/>
      </div>
      <div className='about-text'>
        <h1>LEARN MORE ABOUT US</h1>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem, officiis a. Molestias a illo distinctio nesciunt? Eos doloribus maiores ullam pariatur, amet accusantium ipsam voluptatum enim quia tenetur ea earum, architecto magni voluptate iusto quisquam placeat consequatur dicta repellendus quibusdam!</p>
        <button>READ MORE</button>
      </div>
    </div>
  )
}

export default About
