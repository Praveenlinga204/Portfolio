import React from 'react'
import ProjectsCard from './ProjectsCard'

function Projects() {
    return (
        <div id='Projects' className='p-10 md:p-24 text-white '>
            <h1 className='text-2xl md:text-4xl text-white font-bold m-10'> Projects</h1>
            <div className='py-12 px-8 flex flex-wrap gap-5'>
                <ProjectsCard title="Food Ordering Website" main="Developed a responsive React JS food ordering platform featuring a dynamic shopping cart with real-time
 price calculations and item persistence."/>
            </div>
        </div>
    )
}

export default Projects
