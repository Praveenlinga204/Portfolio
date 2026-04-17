import React from 'react'
import {FaRegEnvelope} from "react-icons/fa"
import{CiLinkedin} from"react-icons/ci"
import {FaGithub} from "react-icons/fa"

function Footer() {
    return (
        <div id='Footer' className='flex justify-around bg-[#465697] text-white p-10 md:p-12 item-center'>
            <div>
                <h1 className='text-2xl md:text-6xl font-bold'> Contact</h1>
                <h3 className='text-sm md:text-2xl font-normal'>Feel Free To reach out!</h3>
            </div>
            <ul className='text-sm md:text-xl'>
                <li className='flex gap-2 items-center ' ><FaRegEnvelope size={20}/>praveenlinga204@gmail.com</li>
                <li className='flex gap-2 items-center mt-5'><CiLinkedin size={20}/>linkedin.com/in/praveen-s-7608a8345</li>
                <li className='flex gap-2 items-center mt-5'><FaGithub size={20}/>https://github.com/Praveenlinga204</li>
            </ul>
        </div>

    )
}

export default Footer
