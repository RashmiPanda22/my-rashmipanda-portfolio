import React, { useState } from 'react';
import { FaBars, FaXmark } from 'react-icons/fa6';

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className="fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo section */}
        <div className="flex flex-col items-start">
          <a href="#" className="text-2xl font-bold text-white">
            Rashmi
            <span className="text-purple-500">Panda</span>
          </a>
          {/* Purple dot moved below Rashmi */}
          <div className="w-3 h-3 bg-purple-500 rounded-full mt-1 ml-1"></div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10">
          <a href="#home" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
            <span>Home</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#about" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
            <span>about</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#skills" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
            <span>skills</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#project" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
            <span>project</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#experience" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
            <span>experience</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#contact" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
            <span>contact</span>
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/* Mobile menu icon */}
        <div className="md:hidden text-white">
          {
            showMenu
              ? <FaXmark onClick={() => setShowMenu(!showMenu)} className='text-2xl cursor-pointer' />
              : <FaBars onClick={() => setShowMenu(!showMenu)} className='text-2xl cursor-pointer' />
          }
        </div>
      </div>

      {/* Mobile Menu */}
      {
        showMenu && (
          <div className='md:hidden mt-4 bg-dark-100 h-screen rounded-lg p-4 flex flex-col space-y-4 justify-center text-center'>
            <a onClick={() => setShowMenu(!showMenu)} href="#home" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
              <span>Home</span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a onClick={() => setShowMenu(!showMenu)} href="#about" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
              <span>about</span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a onClick={() => setShowMenu(!showMenu)} href="#skills" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
              <span>skills</span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a onClick={() => setShowMenu(!showMenu)} href="#project" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
              <span>project</span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a onClick={() => setShowMenu(!showMenu)} href="#experience" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
              <span>experience</span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a onClick={() => setShowMenu(!showMenu)} href="#contact" className="group relative text-white/80 hover:text-purple-500 transition duration-300">
              <span>contact</span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
        )
      }
    </nav>
  )
}

export default Navbar;
