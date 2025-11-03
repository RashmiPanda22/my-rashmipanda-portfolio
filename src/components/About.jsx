import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'
import { aboutInfo } from '../assets/assets.js';


const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
            id='about'
            className='py-20 px-22 bg-dark-200 '
        >
            <div className='container mx-0 px-6'>
                {/* Heading */}
                <h2 className='text-3xl font-bold mb-4 text-white text-center'>About
                    <span className='text-purple-500'>Me</span> </h2>
                
                {/* ✅ TYPO FIX: Added missing closing quote and fixed 'max-auto' to 'mx-auto' */}
                <p className='text-gray-400 text-center mx-auto mb-16'>
                    Get to know more about my backgorund and passion</p> 
                {/* image + my journney */}
                <div className='flex flex-col md:flex-row items-center gap-12 '>
                    {/* image */}
                    <div className='md:w-1/2 rounded-2xl overflow-hidden '>
                           <motion.img 
                           initial={{ opacity: 0, y: 50 }}
                           whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                          viewport={{ once: false, amount:0.2 }}
                          className='w-full h-full object-cover'

                            src={assets.profileImg} alt="Profile"/>
                        </div>
                    {/* text contnt*/}
                       <motion.div 
                       initial={{ opacity: 0, y: 50 }}
                           whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                          viewport={{ once: false, amount:0.2 }}
                          className='md:w-1/2'
                          >
                          <div className='rounded-2xl pb-8'>
                            <h3 className='text-2xl font-semibold mb-6 text-white'>My Journey</h3>
                            <p className='text-gray-300 mb-6'>I am Rashmi Panda, an aspiring Full-Stack Developer with a passion for creating efficient and scalable web applications.
                            My journey into the world of coding began with a curiosity for how websites and applications function behind the scenes.
                            Over time,this curiosity transformed into a deep-seated passion for programming and problem-solving.
                            </p>
                              <p className='text-gray-300 mb-12'>
                            I have honed my skills in various technologies, including React, Node.js, and databases,
                             through both formal education and hands-on projects.
                              </p>
                              {/* cards */}
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                {
                                    aboutInfo.map((data, index)=>(
                                        <div key={index} className='bg-dark-300 rounded-2xl 
                                         p-6 transition-transform-duration-300 hover:translate-y-2 cursor-pointer'>
                                        <div className='text-purple-500 text-4xl mb-4'>
                                            <data.icon />
                                         </div>
                                         <h3 className='text-white mb-4 text-xl font-semibold'>{data.title}</h3>
                                         <p className='text-gray-400 '>{data.description}</p>
                                    </div>

                                    ))
                                } 

                            </div>

                          </div>
                         
                      </motion.div>
                  </div>
                </div>
        </motion.div>
    )
}

export default About