 import React from 'react';
import {motion} from 'framer-motion';
 import {projects} from '../assets/assets.js';
 import {FaArrowRight} from 'react-icons/fa';
 import ProjectCard from '../components/ProjectCard';

 
 const Projects = () => {
   return (
     <motion.div
     initial={{ opacity: 0, y: 50 }}
     whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, ease: 'easeOut' }}
    viewport={{ once: false, amount:0.2 }}
    id='Projects'
    className='py-20 bg-dark-200'
      
     >
         <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold mb-4 text-white text-center'>My <span className='text-purple-500'>Projects</span> </h2>
            <p className='text-center text-gray-400 max-w-2xl mx-auto mb-16'>A selection of projects showcasing my work</p>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
            {/* Project Card 1 */}
            {
                projects.map((project, index)=>(
                    <ProjectCard  key={index} {...project}/>

                ))
         }
     </div> 
        <div className='text-center mt-12'>
            <a href="#" className='inline-flex items-center px-6 
            py-3 border border-purple-500 rounded-lg font-medium hover:bg-purple/20 transition duration-300'>
                <span className='text-white'>View More Projects</span>
                <FaArrowRight className='ml-2 text-white'/>
            </a>

        </div>
        
        
         </div>       
       
     </motion.div>
   )
 }
 
 export default Projects
 