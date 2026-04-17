import React from 'react'
import {FaCss3,FaFigma,FaHtml5,FaJs,FaReact,FaWrench,FaBolt,FaLaptopCode} from "react-icons/fa";
import {SiMongodb} from "react-icons/si"
import { SiExpress } from "react-icons/si";




function Experience() {
    return (
        <div id='Experience' className='p-10 md:p-4'>
            <h1 className='text-2xl md:text-4xl text-white font-bold m-10'>Experience</h1>
            <div className='flex flex-wrap items-center justify-around'>
                <div className='flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10'>
                <span className='p-3 bg-zinc-950 flex item-center rounded-2xl'>
                    <FaHtml5 color='#E34F26 ' size={50}/>
                </span>
                <span className='p-3 bg-zinc-950 flex item-center rounded-2xl'>
                    <FaCss3 color='#1572b6 ' size={50}/>
                </span>
                <span className='p-3 bg-zinc-950 flex item-center rounded-2xl'>
                    <FaReact color='#61DAFB ' size={50}/>
                </span>
                <span className='p-3 bg-zinc-950 flex item-center rounded-2xl'>
                    <FaJs color='#F7DF1E ' size={50}/>
                </span>
                <span className='p-3 bg-zinc-950 flex item-center rounded-2xl'>
                    <SiMongodb color='#47A248' size={50}/>
                </span>
                 <span className='p-3 bg-zinc-950 flex item-center rounded-2xl'>
                    <SiExpress color='#1572b6 ' size={50}/>
                </span>
                </div>
                <div >
                     <div className='flex gap-10 bg-slate-950 mt-4 bg-opacity-45 rounded-lg p-4 items-center'>
                    <FaLaptopCode color='#4285F4' size={50}/>
                    <span className='text-white'>
                        <h2 className='leading-tight'>Learning MERN Stack</h2>
                        <p className='text-sm leading-tight font-thin'>
                            Actively Seeking
                        </p>
                    </span>
                </div>
                    <div className='flex gap-10 bg-slate-950 mt-4 bg-opacity-45 rounded-lg p-4 items-center'>
                    <FaWrench color='#4285F4' size={50}/>
                    <span className='text-white'>
                        <h2 className='leading-tight'>Tirumala Radiator Service</h2>
                        <p className='text-sm leading-tight font-thin'>
                            April  2024  -Present 
                        </p>
                        <p className='text-sm leading-tight font-thin'>
                            Service Advisor
                        </p>
                    </span>
                    
                </div>
                <div className='flex gap-10 bg-slate-950 mt-4 bg-opacity-45 rounded-lg p-4 items-center'>
                    <FaBolt color='#4285F4' size={50}/>
                    <span className='text-white'>
                        <h2 className='leading-tight'>Maniranjan Diesels Sales and Service</h2>
                        <p className='text-sm leading-tight font-thin'>
                            Service Engineer
                        </p>
                    </span>
                </div>
               
                </div>    
            </div>
            
        </div>
    )
}

export default Experience
