import React from 'react'
import HTML from '../assets/html.png'
import CSS from '../assets/css-3.png'
import JS from '../assets/js.png'
import NODE from '../assets/node-js.png'
import PHYSICS from '../assets/physics.png'
import DATA from '../assets/data-server.png'
import { FaGraduationCap } from 'react-icons/fa'
import { GiSchoolBag } from 'react-icons/gi';
import { MdComputer } from 'react-icons/md';

const About = () => {
  return (
    <div className='min-h-screen opacity-0 animate-fadeIn bg-black flex flex-col items-center  font-serif p-2'>
      <h1 className=' text-2xl md:text-4xl font-bold text-blue-500 text-center mt-14 mb-4'>About Me  👇</h1>
      <div className='bg-gray-800  w-[300px] md:max-w-3xl md:w-full mt-6 p-6 rounded-lg '>

        <p className='mt-2  hover:scale-105 transition-transform duration-500 bg-gradient-to-r from-rose-500 via-blue-500 to-red-500 bg-clip-text text-transparent font-semibold'>
          For the past three months, I have been fully immersed in a Full Stack Development
          course, where I am building strong skills in the MERN stack (MongoDB, Express.js,
          React, Node.js). This program has allowed me to turn my interest in technology into
          a structured learning path, and each day has been a step toward becoming a confident
          and capable developer.
        </p>
        <p className='mt-4 hover:scale-105 transition-transform duration-500 font-semibold bg-gradient-to-r from-amber-300 via-purple-500 to-green-500 bg-clip-text text-transparent'>
          While my background originally began in a completely different field, I’ve always
          admired technology and its impact. Over time, I realized that I wanted to do more
          than just admire it — I wanted to be part of creating it. That reflection guided me
          to choose software development, a field where I can apply both creativity and logical
          thinking to build meaningful digital solutions.
        </p>
        <p className='mt-4 hover:scale-105 transition-transform duration-500 bg-gradient-to-r font-semibold from-lime-400 via-slate-400 to-sky-600 bg-clip-text text-transparent '>
          Today, I see myself as an aspiring full stack developer, continuously learning,
          experimenting, and challenging myself to grow. What excites me most about this journey
          is the balance between problem-solving and creativity — from structuring data to
          designing user-friendly interfaces. My focus is to keep learning, keep building, and
          shape a career where I contribute to impactful and modern web applications.
        </p>
      </div>
      <h1 className=' text-2xl md:text-3xl font-semibold mt-6 text-blue-500 text-center'>My Skills</h1>
      <div className=' w-full max-w-5xl grid  grid-cols-2 md:grid-cols-3 gap-4 p-4 justify-items-center '>
        <div className='flex flex-col items-center p-4 border border-white min-h-[250px] rounded-md hover:scale-105 transition-transform duration-300'>
          <img src={HTML} style={{ width: '100px' }} className='mt-3 p-3  '></img>
       <p className='text-center'> Strong foundation in creating semantic and accessible web pages with clean structure.</p>   
        </div>
        <div className='flex flex-col items-center p-4 border border-white min-h-[250px] rounded-md hover:scale-105 transition-transform duration-300' > 
          <img src={CSS} style={{ width: '100px' }} className='mt-3 p-3 '></img>
          <p className='text-center'>Skilled in styling and layout design using Flexbox, Grid, and responsive design principles to create modern and mobile-friendly interfaces.</p>
        </div>
        <div className='flex flex-col items-center p-4 border border-white min-h-[250px] rounded-md hover:scale-105 transition-transform duration-300'>
        <img src={JS} style={{ width: '100px' }} className='mt-3 p-3  '></img>
       <p className='text-center'>Proficient in core concepts like DOM manipulation, ES6+ features, event handling, and logic building for interactive web experiences.</p>
        </div>
        <div className='flex flex-col items-center p-4 border border-white min-h-[250px] rounded-md hover:scale-105 transition-transform duration-300'>
          <img src={PHYSICS} style={{ width: '100px' }} className='mt-3 p-3 '></img>
        <p className='text-center'>Hands-on experience building dynamic and reusable components, managing state with hooks, and creating responsive single-page applications.</p>
        </div>
        <div className='flex flex-col items-center p-4 border border-white min-h-[250px] rounded-md hover:scale-105 transition-transform duration-300'>
          <img src={NODE} style={{ width: '100px' }} className='mt-3 p-3 '></img>
       <p className='text-center'>Experience building server-side applications, handling APIs, and working with packages in the Node ecosystem.</p>
        </div>
        <div className='flex flex-col items-center p-4 border border-white min-h-[250px] rounded-md hover:scale-105 transition-transform duration-300 '>
          <img src={DATA} style={{ width: '100px' }} className='mt-3 p-3  '></img>
       <p className='text-center'>Familiar with NoSQL database design, performing CRUD operations, and integrating databases with backend applications.</p>
        </div>
      </div>
      <h1 className=' text-xl md:text-3xl font-semibold mt-6 text-blue-500 text-center'>Educations & Certifications 📚</h1>
    
          <div className='border border-white w-[300px] md:w-full flex-col flex items-center max-w-3xl p-4 rounded-md m-6 hover:scale-105 transition-transform duration-300'>
            <FaGraduationCap className='w-16 h-16 mb-3 text-orange-400'/>
           <h2 className=' text-lg text-center md:text-2xl font-bold text-orange-400'>Bachelor of Arts in Literature</h2>
           <p className='mt-2  text-base  md:text-lg text-center text-gray-300'>Bon Secours College for Women,2022-2025</p>
          </div>
          <div className='border border-white w-[300px] md:w-full flex-col flex items-center max-w-3xl p-4 rounded-md m-6 hover:scale-105 transition-transform duration-300'>
            <MdComputer className='w-16 h-16 mb-3 text-orange-400'/>
           <h2 className=' text-lg  text-center md:text-2xl font-bold text-orange-400'>Diploma in Computer Applications</h2>
           <p className='mt-2 text-base md:text-lg text-center text-gray-300'>Bharathidasan University,2022-2023</p>
          </div>
          <div className='border border-white w-[300px] md:w-full flex-col flex items-center max-w-3xl p-4 rounded-md m-6 hover:scale-105 transition-transform duration-300'>
            <GiSchoolBag className='w-16 h-16 mb-3 text-orange-400'/>
               <h2 className= 'text-lg text-center md:text-2xl font-bold text-orange-400'>Higher Secondary (Biology Stream)</h2>
           <p className='mt-2 text-base md:text-lg text-center text-gray-300'>Regina Caeli Girls Higher Secondary School,2020-2022</p>
          </div>
     
     
    </div>
  )
}

export default About
