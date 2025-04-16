import React from 'react'
import step1 from "../assets/step1.webp"
import step2 from "../assets/step2.webp"
import step3 from "../assets/step3.webp"
import step4 from "../assets/step4.webp"
const Steps = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className={`${darkMode && "dark" }`}>
    <div className='bg-white dark:bg-neutral-900 w-full px-20 flex flex-col lg:flex-col lg:justify-between lg:px-50 pt-10 lg:pt-20'>

       
  <div className=' grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-10 md:px-16 lg:px-20 pb-20'>
       {[
    { icon: '🍔', label: 'Fast Food' },
    { icon: '🥩', label: 'Non Veg' },
    { icon: '🍰', label: 'Dessert' },
    { icon: '🍸', label: 'Cocktails' },
   ].map(({ icon, label }) => (
    <div
      key={label}
      className='flex items-center hover:scale-103 dark:bg-neutral-600/70 justify-center w-full sm:w-auto rounded-full px-4 py-3 sm:px-6 sm:py-4 border-none shadow-[0px_15px_17px_3px_rgba(0,0,0,0.1)] dark:shadow-[0px_10px_27px_3px_rgba(149,_157,_165,_0.2)] gap-3 cursor-pointer transition-all duration-300'
    >
      <div className='h-12 w-12 rounded-full border border-black hover:border-red-500 transition-all duration-150 flex items-center justify-center text-2xl '>
        {icon}
      </div>
      <h1 className='text-xl sm:text-2xl md:text-2xl lg:text-3xl text-black dark:text-white'>{label}</h1>
    </div>
  ))}
</div>


    </div>
    </div>
  )
}

export default Steps