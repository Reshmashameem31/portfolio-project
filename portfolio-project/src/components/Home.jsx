import React from 'react'
import HTML from '../assets/html.png'
import CSS from '../assets/css-3.png'
import JS from '../assets/js.png'
import NODE from '../assets/node-js.png' 
import PHYSICS from '../assets/physics.png'
import DATA from '../assets/data-server.png'
import P1 from "../assets/p-1.png" 
import AVATAR from '../assets/avatarnew.png'
import P3 from '../assets/p-3.png'
import P4 from '../assets/p-4.png' 
import P6 from '../assets/p-6.png'
import P7 from '../assets/p-7.png'
import P8 from '../assets/p-8.png'

import {useNavigate} from 'react-router-dom'

const Home = () => {
  const navigate=useNavigate()
  const handleClick=()=>{
    navigate('/projects')
  }
  const handleAbout=()=>{
    navigate('/about')
  }
  return (
    <div className='bg-black min-h-screen opacity-0 animate-fadeIn font-serif  '>
        <div className=' flex flex-col items-center justify-center'>
         <h1 className='  items-center p-4  mt-14 text-2xl md:text-5xl font-bold  text-[#1F51FF] '
         style={{textShadow:"2px 2px 5px white"}} >Welcome to my Portfolio</h1> 
         </div> 
 
        <div className='flex justify-center  '>
         
        <p className=" text-base md:text-lg text-gray-300 mt-2  text-center max-w-2xl">
          Explore my journey as a budding <span className="font-medium text-orange-400">MERN stack developer</span>,  
          where I turn ideas into functional, user-friendly web applications.  
          Here, you’ll find my projects, skills, and a glimpse into my learning journey,  
          as I continue to grow and develop in the world of web development.
        </p>
      </div> 
    <div className="mt-6 flex justify-center items-center w-full">
  <div className="border px-10 py-3 rounded-full">
    <img src={AVATAR} className=" w-48 md:w-56 rounded-full" />
  </div>
</div>

       <div className='justify-evenly gap-6 p-6  flex m-4'> <p className=' text-base md:text-xl'>
         I’m <span className='text-orange-400 font-italic text-xl md:text-4xl'>Reshma</span>
         <span className='text-orange-600 text-xl md:text-4xl font-italic'> Shameem</span>, 
         an aspiring MERN stack developer passionate about building dynamic and 
         user-friendly web applications. Over the past few months, I’ve been learning and experimenting with MongoDB, Express.js, React, and Node.js, gradually turning my ideas into functional projects. What excites me about 
         the MERN stack is how each technology works together seamlessly — from managing data to creating interactive interfaces — giving me the tools to craft complete, end-to-end solutions. Coming from a literature background,
          I bring with me strong analytical and communication skills that complement 
         my journey into software development. 
         I believe that just like storytelling, coding is about clarity, structure, and creativity.
          My mission is to grow into a developer who can deliver scalable, modern, and elegant digital experiences, while continuously learning and adapting to new technologies in the ever-evolving world of web development. 
          </p>
           </div>
        <div>
            <h2 className='text-xl md:text-3xl font-semibold text-blue-500 text-center'>My Key Skills</h2>
            <div className='grid grid-cols-3 gap-4 p-4 justify-items-center  '>
            <img src={HTML} style={{width:'100px'}} className='mt-3 p-3  hover:rounded-full hover:border-2 hover:border-blue-600'></img>
              <img src={CSS} style={{width:'100px'}} className='mt-3 p-3  hover:rounded-full hover:border-2 hover:border-blue-600'></img>
                    <img src={JS} style={{width:'100px'}} className='mt-3 p-3  hover:rounded-full hover:border-2 hover:border-blue-600'></img>
                     <img src={PHYSICS} style={{width:'100px'}} className='mt-3 p-3  hover:rounded-full hover:border-2 hover:border-blue-600'></img>
                     <img src={NODE} style={{width:'100px'}} className='mt-3 p-3  hover:rounded-full hover:border-2 hover:border-blue-600'></img>
                        <img src={DATA} style={{width:'100px'}} className='mt-3 p-3  hover:rounded-full hover:border-2 hover:border-blue-600'></img>
              </div>   
              <div className='mt-2 '>
                  <h2 className='text-xl md:text-3xl font-semibold text-blue-500 text-center'>Click to view my projects below 👇</h2>
                  <div className='grid grid-cols-3 justify-items-center mt-4 p-2'>
                    <img src={P1}  className='mt-3 p-3 w-96 cursor-pointer border border-amber-600 hover:scale-110' onClick={handleClick}></img>
                   
                        <img src={P3}  className='mt-3 p-3 w-96 cursor-pointer  border border-amber-600 hover:scale-110' onClick={handleClick}></img>
                          <img src={P4}  className='mt-3 p-3 w-96 cursor-pointer  border border-amber-600 hover:scale-110' onClick={handleClick}></img>
                       
                             <img src={P6}  className='mt-3 p-3 w-96 cursor-pointer  border border-amber-600 hover:scale-110' onClick={handleClick}></img>
            <img src={P7}  className='mt-3 p-3 w-96 cursor-pointer  border border-amber-600 hover:scale-110' onClick={handleClick}></img>
                                      <img src={P8}  className='mt-3 p-3 w-96 cursor-pointer  border border-amber-600 hover:scale-110' onClick={handleClick}></img>           
                          </div>
                </div>     
        </div>

           <h2 className=' text-xl md:text-3xl font-semibold text-blue-500 text-center mt-4'>Click below 👇</h2>
           <div className='flex justify-center mt-2  '>
           <button onClick={handleAbout} className='p-2 bg-amber-600 text rounded-full mb-4 hover:bg-amber-800'>About</button>
   </div>
    </div>
  )
}

export default Home
