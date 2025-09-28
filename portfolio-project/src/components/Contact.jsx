import React from 'react'
import  {FaLinkedin,FaGithub} from 'react-icons/fa'
const Contact = () => {

  return (
    <div className='bg-black min-h-screen font-serif opacity-0 animate-fadeIn p-5'>
    <h1 className=' text-2xl md:text-4xl font-bold text-blue-500 text-center mt-14 mb-4'>Ways to Reach Me 📡</h1>
        <p className='text-white font-semibold text-base md:text-xl  mt-3 mb-4 text-center'> I’d love to connect with you!  
        Whether it’s about a collaboration, project ideas, or just to say hi,  
        feel free to drop me a message below.</p>
    <div className='flex flex-col items-center p-4 justify-center '>
        
     <div className='bg-gray-800 w-[300px] md:w-fit p-10 rounded-xl  flex flex-col items-center'>
       <h2 className=' text-2xl md:text-3xl font-semibold text-blue-500 text-center mb-4 '>Contact Me 👇</h2>
     <input className='rounded-full w-52 md:w-96 px-10 py-3 m-2 outline-none focus:ring-2 focus:ring-blue-500' placeholder='Name'></input><br/>
        <input className='rounded-full w-52 md:w-96 px-10 py-3 m-2 outline-none focus:ring-2 focus:ring-blue-500 '  placeholder='Email'></input><br/>
           <input className='rounded-full w-52 md:w-96 px-10 py-3 outline-none  focus:ring-2 focus:ring-blue-500 m-2'  placeholder='Message'></input>
           <button className='rounded-full w-52 md:w-96 px-10 py-3 hover:bg-amber-600 bg-amber-500 m-6 text-lg md:text-xl font-medium'>Message 📩</button>
     </div>
    </div>
    <div className='flex  mt-3 flex-col justify-center items-center'>
        
    <h3 className="text-white mt-3 text-xl md:text-2xl font-semibold mb-2">View GitHub Repos</h3>
     <a href='https://github.com/Reshmashameem31' className='flex mt-3  justify-center gap-2 md:w-52 px-6 py-3 bg-blue-600 text-white rounded-full'  target="_blank"
  rel="noopener noreferrer"> <FaGithub size={24}/>Github</a>
    <h3 className="text-white  mt-3 text-xl md:text-2xl font-semibold mb-2">Connect on LinkedIn</h3>
   <a href='https://www.linkedin.com/in/reshmashameem/' className='flex mt-3 justify-center gap-2 px-6 py-3 md:w-52 bg-blue-600 text-white rounded-full'  target="_blank"
  rel="noopener noreferrer">  <FaLinkedin size={24} /> LinkedIn</a>
  </div>
    </div>
  )
}

export default Contact