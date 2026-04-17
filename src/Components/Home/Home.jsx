import React from 'react'
import AvatarImage from "../../assets/7358602-removebg-preview.png"
import TextChanger from '../../TextChanger'

function Home() {
    return (
        <div className='text-white flex w-full justify-between items-start p-10 md:p-20'>
            <div className='md:2/4 md:pt-10'>
            <h1 className='text-3xl md:text-6xl font-bold flex leading-normal tracking-tighter'>
                {<TextChanger/>}
            </h1>
            <p className='text-sm md:text-2xl tracking-tight '>
              "Analytical Mechanical Engineer  turned  MERN Stack Developer.<br></br>
               Dedicated to creating high-performance web solutions using React, Node.js, and Express.<br />
             Focused on writing clean, maintainable code and solving complex technical challenges."  
                </p>
                <button className='mt-5 md:md-10 text-white py02 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]' >Contact Me</button>
            </div>
            <div>
                <img src={AvatarImage} alt="" className='' />
            </div>
        </div>
    )
}

export default Home
