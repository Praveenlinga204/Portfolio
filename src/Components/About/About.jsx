import React from 'react'
import AboutImg from "../../assets/7358653-removebg-preview.png"
import { IoArrowForward } from "react-icons/io5"
function About() {
    return (
        <div id='About' className='text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-x1
        mx-10 md:mx20 bg:opacity-30 rounded-lg p-12'>
            <div >
                <h2 className='text-2xl md:text-4xl font-bold'>About</h2>
                <div className='md:flex flex-wrap flex-col md:flex-row item-center'>
                    <img src={AboutImg} className='md:h-80' alt="About Img" />
                    <ul>
                        <div className='flex gap-3 py-4 '>
                            <IoArrowForward size={30} className="mt-1" />
                            <span className='w-96'>
                                <h1 className='text-xl md:text-2xl font-semibold leading-normal'>MERN Stack Developer</h1>
                                <p className='text-sm md:text-md leading-tight'>
                                    "Aspiring MERN Stack Developer with a strong foundation in React.js and Node.js,
                                     eager to leverage hands-on experience building full-stack applications like a
                                      Food Ordering System. Seeking an entry-level position to contribute to scalable 
                                      web solutions."</p>
                            </span>
                        </div>
                        <div className='flex gap-3 py-4 '>
                            <IoArrowForward size={30} className="mt-1" />
                            <span className='w-96'>
                                <h1 className='text-xl md:text-2xl font-semibold leading-normal'>FrontEnd</h1>
                                <p className='text-sm md:text-md leading-tight'>
                                    "Motivated Frontend Developer in training with a strong grasp of HTML5, CSS3, and JavaScript. 
                                    Currently specializing in building responsive, mobile-first web interfaces using Bootstrap. 
                                    Passionate about transforming design mockups into functional, user-centric
                                     web applications and eager to contribute to a collaborative development team."</p>
                            </span>
                        </div>
                        <div className='flex gap-3 py-4 '>
                            <IoArrowForward size={30} className="mt-1" />
                            <span className='w-96'>
                                <h1 className='text-xl md:text-2xl font-semibold leading-normal'>Backend</h1>
                                <p className='text-sm md:text-md leading-tight'>
                                    "Backend Developer with a focus on Node.js and Express.js, dedicated to building efficient
                                     REST APIs and managing data with MongoDB and MySQL."</p>
                            </span>
                        </div>
                         
                    </ul>
                </div>
            </div>


        </div>
    )
}

export default About
