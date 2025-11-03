 import React from 'react'
 import {motion} from 'framer-motion';
 import {FaDribbble, FaEnvelope, FaMapMarkerAlt, FaPhoenixFramework, FaPhone} from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa6';
import { LiaLinkedin } from 'react-icons/lia';
import { BsTwitter } from 'react-icons/bs';

 
 const Contact = () => {
   return (
     <motion.div
      initial={{ opacity: 0, y: 50 }}
     whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, ease: 'easeOut' }}
    viewport={{ once: false, amount:0.2 }}
    id='contact'
    className='py-20 bg-dark-200'
     >
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center text-white mb-4'>Get In <span className='text-purple-500'>Touch</span></h2>
            <p className='text-gray-400 text-center
             max-w-2xl mx-auto mb-16 '>
              Thank you so much to visit my portfolio</p>
            <div className='grid  grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
              {/*contact form*/}
               <div>
                <form className='space-y-6'>
                  <div>
                    <lable htmlFor="name" className='block
                     text-gray-300 mb-2 '> Your Name</lable>
                    <input type="text"  className='w-full px-4 py-3 rounded-lg
                     bg-dark-300 outline-none border border-dark-400'/>
                  </div>
                  <div>
                    <lable htmlFor="email" className='block
                     text-gray-300 mb-2 '> Email Address </lable>
                    <input type="text"  className='w-full px-4 py-3 rounded-lg
                     bg-dark-300 outline-none border border-dark-400'/>
                  </div>
                  <div>
                    <lable htmlFor="message" className='block
                     text-gray-300 mb-2 '> Your Message</lable>
                    <textarea type="text"  className='w-full h-40 px-4 py-3 rounded-lg
                     bg-dark-300 outline-none border border-dark-400'/>
                  </div>
                  <button type="submit" className='w-full px-6 py-3 text-white
                   bg-purple-400 rounded-lg font-medium hover:bg-purple-700
                    transition duration-300 cursor-pointer'>send message</button>

                </form>
               </div>
               {/*contact information*/}
               <div className='space-y-8'>
                <div className='flex items-start  '>
                  <div className='text-2xl text-purple-500 mr-4'>
                    < FaMapMarkerAlt className='text-white'/>
                  </div>
                   <div>
                    <h3 className='text-lg font-semibold mn-2 text-white'>Location</h3>
                    <p className='text-gray-400'>Bhopal , Bharat nagar</p>
                   </div>
                </div>
                <div className='flex items-start  '>
                  <div className='text-2xl text-purple-500 mr-4'>
                    < FaEnvelope className='text-white'/>
                  </div>
                   <div>
                    <h3 className='text-lg font-semibold mn-2 text-white'>Email</h3>
                    <p className='text-gray-400'>rashmipanda591@gmail.com</p>
                   </div>
                </div>
                <div className='flex items-start  '>
                  <div className='text-2xl text-purple-500 mr-4'>
                    < FaPhone className='text-white'/>
                  </div>
                   <div>
                    <h3 className='text-lg font-semibold mn-2 text-white'>Phone</h3>
                    <p className='text-gray-400'> +91 8225970810</p>
                   </div>
                </div>
                <div className='pt-4'>
                  <h3 className='text-white text-lg font-semibold mb-4'>follow Me</h3>
                  <div className='flex space-x-4'>
                    <a href='#' className='w-12 h-12 rounded-full
                     bg-dark-300 flex items-center justify-center text-purple-500
                      hover:bg-purple-700 hover:text-white transiton duration-300 '>
                      <FaGithub/> </a>
                      <a href='#' className='w-12 h-12 rounded-full
                     bg-dark-300 flex items-center justify-center text-orange-500
                      hover:bg-orange-700 hover:text-white transiton duration-300 '>
                      <LiaLinkedin/> </a>
                      <a href='#' className='w-12 h-12 rounded-full
                     bg-dark-300 flex items-center justify-center text-blue-500
                      hover:bg-blue-700 hover:text-white transiton duration-300 '>
                      <BsTwitter/> </a><a href='#' className='w-12 h-12 rounded-full
                     bg-dark-300 flex items-center justify-center text-pink-500
                      hover:bg-pink-700 hover:text-white transiton duration-300 '>
                      <FaDribbble/> </a>
                     

                  </div>
                </div>

               </div>
            </div>
        </div>
       
     </motion.div>
   )
 }
 
 export default Contact
 