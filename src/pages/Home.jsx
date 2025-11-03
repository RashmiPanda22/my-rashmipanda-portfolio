 import React from 'react'
 import Hero from '../components/Hero.jsx'
 import About from '../components/About.jsx'
  import SKills from '../components/Skills.jsx'
  import Projects from '../components/Projects.jsx'
  import  Work    from '../components/Work.jsx'
import Contact from '../components/Contact.jsx'
  import Footer from '../components/Footer.jsx'

 function Home() {
   return (
     <div>
       <Hero/>
       <About/>
       <SKills/> 
       <Projects/>
       <Work/>
       <Contact/>
       <Footer/>
       
     </div>
   )
 }
 
 export default Home
 