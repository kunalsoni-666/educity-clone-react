import React from 'react'
import './about.css'
import { assets } from '../../assets/assets/assets'


const About = () => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={assets.about} alt="" className='about-img' />
         <img src={assets.play_icon} alt="" className='play-icon' />
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomarrow's Leaders Today</h2>
        <p>
            Embark on the transformative educational journey with our 
            university is comprehensive education programs. Our cutting-edge curriculum is designed to empower students with the knowledge,
            skills, and experience needed to excel in the dynamic field of education .
        </p>
        <p>
            With a focus on innovation , hands-on learning , and personalized mentorship,
            our programs prepare aspiring educators to make a meaningful impact in classrooms, schools ,and communites.
        </p>
        <p>
            Whether you aspire to become a teacher , administrator,
            counselor, or educational Leader , our diverse range of programs
            offers the perfect pathway to achieve your goals and unlock your 
            full potential in shaping the future of education.
        </p>
      </div>
    </div>
  )
}

export default About;
