 import React from 'react'
 import Hero from '../components/Hero'
 import About from '../components/about'
  import SKills from '../components/Skills.jsx'
  import Projects from '../components/Projects.jsx'
  import  Work    from '../components/Work.jsx'
import Contact from '../components/Contact.jsx'
  import Footer from '../components/footer.jsx'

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
 