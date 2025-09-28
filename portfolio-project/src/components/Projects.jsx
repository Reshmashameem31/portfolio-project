import React from 'react'
import P1 from "../assets/p-1.png" 

import P3 from '../assets/p-3.png'
import P4 from '../assets/p-4.png' 
import P6 from '../assets/p-6.png'
import P7 from '../assets/p-7.png'
import P8 from '../assets/p-8.png'
const Projects = () => {
  return (
  <div className='bg-black min-h-screen flex flex-col items-center p-2 opacity-0 animate-fadeIn font-serif'>
  <h1 className=' text-2xl md:text-4xl font-bold text-blue-500 text-center mt-14 '>My Projects 👇</h1>

  <div className='md:max-w-2xl w-[300px] md:w-full border mt-3  border-white p-2 flex flex-col items-center rounded-md'>
    <img src={P8} className='w-full h-72 object-cover rounded-md' />
    
   
    <div className='flex flex-col items-center  w-full text-center mt-3'>
      <h2 className=  ' text-xl font-bold text-orange-400'>BulkMail App</h2>
      <p className='text-gray-300 text-sm mt-2'>
        This application allows users to send emails to multiple recipients efficiently.
        React handles the frontend, Node.js/Express the backend.
      </p>
    </div>

    <div className='flex gap-3 mt-3'>
      <a href='https://github.com/Reshmashameem31/NewBulkmail' className='bg-blue-500 text-white rounded-full px-4 py-2 text-sm hover:bg-blue-800'>GitHub</a>
      <a href='https://newbulkmailrepofrontend.onrender.com/' className='bg-amber-400 text-white rounded-full px-4 py-2 text-sm hover:bg-amber-600'>Live</a>
    </div>
  </div>

  <div className='w-[300px] max-w-2xl md:w-full border border-white p-2 flex flex-col items-center mt-4 rounded-md'>
    <img src={P7} className='w-full h-72 object-cover rounded-md' />
    
   
    <div className='flex flex-col items-center w-full text-center mt-3'>
      <h2 className='text-xl font-bold text-orange-400'>Login and Singup Page</h2>
      <p className='text-gray-300 text-sm mt-2'>
       This application allows users to create an account and log in securely.
        The frontend is built with React, providing a responsive and user-friendly interface.
         The backend uses Node.js/Express to handle authentication, manage user data, and securely store passwords.
          Users can register, log in, and access protected routes, demonstrating a complete fullstack authentication workflow. 
          This project showcases skills in form handling, API integration, and secure user authentication.
      </p>
    </div>

    <div className='flex gap-3 mt-3'>
      <a href='https://github.com/Reshmashameem31/login-frontend' className='bg-blue-500 text-white rounded-full px-4 py-2 text-sm hover:bg-blue-800'>GitHub</a>
      <a href='https://login-frontend-bay.vercel.app/' className='bg-amber-400 text-white rounded-full px-4 py-2 text-sm hover:bg-amber-600'>Live</a>
    </div>
  </div>
   <div className='max-w-2xl w-[300px] md:w-full border border-white p-2 flex flex-col items-center mt-4 rounded-md'>
    <img src={P6} className='w-full h-72 object-cover rounded-md' />
    
   
    <div className='flex flex-col items-center w-[300px] md:w-full text-center mt-3'>
      <h2 className='text-xl font-bold text-orange-400'>Weather App</h2>
      <p className='text-gray-300 text-sm mt-2'>
      A responsive React web app that fetches live weather data from a public API. Users can search for any city to see the current temperature, weather conditions, and additional details. Demonstrates API integration, state management, and dynamic UI updates in React.
      </p>
    </div>

    <div className='flex gap-3 mt-3'>
      <a href='https://github.com/Reshmashameem31/Weather-app' className='bg-blue-500 text-white rounded-full px-4 py-2 text-sm hover:bg-blue-800'>GitHub</a>
      <a href='https://weather-app-kappa-orcin-38.vercel.app/' className='bg-amber-400 text-white rounded-full px-4 py-2 text-sm hover:bg-amber-600'>Live</a>
    </div>
  </div>
   <div className='max-w-2xl w-[300px] md:w-full border border-white p-2 flex flex-col items-center mt-4 rounded-md'>
    <img src={P4} className='w-full h-72 object-cover rounded-md' />
    
   
    <div className='flex flex-col items-center w-full text-center mt-3'>
      <h2 className='text-xl font-bold text-orange-400'>Apple Clone</h2>
      <p className='text-gray-300 text-sm mt-2'>
      A static, responsive clone of the Apple website built using React. Showcases clean layout design, navigation menus, product sections, and responsive UI. Demonstrates proficiency in React components, CSS styling, and modern frontend development practices.
      </p>
    </div>

    <div className='flex gap-3 mt-3'>
      <a href='https://github.com/Reshmashameem31/apple--clone' className='bg-blue-500 text-white rounded-full px-4 py-2 text-sm hover:bg-blue-800'>GitHub</a>
      <a href='https://reshmashameem31.github.io/apple--clone/' className='bg-amber-400 text-white rounded-full px-4 py-2 text-sm hover:bg-amber-600'>Live</a>
    </div>
  </div>
   <div className='max-w-2xl  w-[300px] md:w-full border border-white p-2 flex flex-col items-center mt-4 rounded-md'>
    <img src={P3} className='w-full h-72 object-cover rounded-md' />
    
   
    <div className='flex flex-col items-center w-full text-center mt-3'>
      <h2 className='text-xl font-bold text-orange-400'>Greenden Project</h2>
      <p className='text-gray-300 text-sm mt-2'>
     A visually appealing website built with HTML, Tailwind CSS, and some JavaScript for interactivity. Focuses on responsive design, modern UI elements, and smooth user experience. Demonstrates ability to create clean, functional, and visually engaging web pages.
      </p>
    </div>

    <div className='flex gap-3 mt-3'>
      <a href='https://github.com/Reshmashameem31/greenden-tailwind' className='bg-blue-500 text-white rounded-full px-4 py-2 text-sm hover:bg-blue-800'>GitHub</a>
      <a href='https://reshmashameem31.github.io/greenden-tailwind/' className='bg-amber-400 text-white rounded-full px-4 py-2 text-sm hover:bg-amber-600'>Live</a>
    </div>
  </div>
   <div className='max-w-2xl w-[300px] md:w-full border border-white p-2 flex flex-col items-center mt-4 rounded-md'>
    <img src={P1} className='w-full h-72 object-cover rounded-md' />
    
   
    <div className='flex flex-col items-center w-full text-center mt-3 '>
      <h2 className='text-xl font-bold text-orange-400'>Udemy Clone</h2>
      <p className='text-gray-300 text-sm mt-2'>
     A static replica of the Udemy website built using HTML and CSS. Focuses on layout, styling, and responsiveness. Demonstrates ability to recreate existing website designs with clean and structured code.
      </p>
    </div>

    <div className='flex gap-3 mt-3 '>
      <a href='https://github.com/Reshmashameem31/udemy-clone' className='bg-blue-500 text-white rounded-full px-4 py-2 text-sm hover:bg-blue-800'>GitHub</a>
      <a href='https://reshmashameem31.github.io/udemy-clone/' className='bg-amber-400 text-white rounded-full px-4 py-2 text-sm hover:bg-amber-600'>Live</a>
    </div>
  </div>
  </div>
  



  )
}

export default Projects
