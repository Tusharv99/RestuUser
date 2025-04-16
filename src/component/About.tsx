import React from 'react'
import food from "../assets/foodplate.png"

const About = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className={`${darkMode && "dark" }`}>
    <main className='bg-white dark:bg-neutral-900 flex items-center flex-col pt-45 '>
      <h1 className='text-stroke text-6xl font-bold font-serif text-black dark:text-white'>ABOUT US</h1>
    <div className="bg-white dark:bg-neutral-900  grid grid-cols-1 lg:grid-cols-2 gap-10 w-full py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-60 mx-auto">
      
      {/* Image Section */}
      <div className="flex items-center justify-center">
        <img src={food} alt="food plate" className="w-full max-w-[400px] sm:max-w-[450px]" />
      </div>

      {/* Text Section */}
      <div className='flex flex-col gap-5'>
        <h1 className='font-bold text-3xl sm:text-4xl lg:text-5xl font-serif  text-black dark:text-white'>
          Food Is An Important Part Of Balanced Diet
        </h1>

        <p className='font-light text-sm sm:text-md mt-2 sm:mt-4 text-gray-600 dark:text-gray-200'>
        Some padding is added to the combined layout. Every toast is supported by vitality. Let it be connected to the wise, both with hard edges and pure result. Try to be with the chosen one or yourself with balanced energy in life.
        </p>

        <p className='font-light text-sm sm:text-md text-gray-600 dark:text-gray-200'>
          Some support grows through the gathering. Every drink should support life. Let the wise man be free from stress, let the thorn be set aside, and the outcome be pure. He who wants, should pursue the very essence of development with me.
        </p>

        {/* Stats Section */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4'>
          <div className='flex flex-col items-center justify-center shadow-[0px_0px_48px_-7px_rgba(0,_0,_0,_0.1)] p-6 rounded-2xl w-full'>
            <h1 className='font-bold text-3xl sm:text-4xl text-orange-500'>500+</h1>
            <h3 className='text-lg sm:text-2xl text-center dark:text-white'>Food Delivered</h3>
          </div>
          <div className='flex flex-col items-center justify-center shadow-[0px_0px_48px_-7px_rgba(0,_0,_0,_0.1)] p-6 rounded-2xl w-full'>
            <h1 className='font-bold text-3xl sm:text-4xl text-orange-500'>300+</h1>
            <h3 className='text-lg sm:text-2xl text-center dark:text-white'>Satisfied</h3>
          </div>
          <div className='flex flex-col items-center justify-center shadow-[0px_0px_48px_-7px_rgba(0,_0,_0,_0.1)] p-6 rounded-2xl w-full'>
            <h1 className='font-bold text-3xl sm:text-4xl text-orange-500'>50+</h1>
            <h3 className='text-lg sm:text-2xl text-center dark:text-white'>Experience</h3>
          </div>
        </div>
      </div>
    </div>
    </main>
    </div>
  )
}

export default About
