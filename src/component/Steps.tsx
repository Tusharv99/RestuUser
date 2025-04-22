import React from 'react'
import step1 from "../assets/step1.webp"
import step2 from "../assets/step2.webp"
import step3 from "../assets/step3.webp"
import step4 from "../assets/step4.webp"



const Steps = ({ darkMode }: { 
  darkMode: boolean; 
})  => {
  return (
    <div className={`${darkMode && "dark"}`}>
      <div className='bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] w-full px-4 xs:px-6 sm:px-10 md:px-16 lg:px-20 xl:px-40 pt-6 sm:pt-10 md:pt-16 lg:pt-20 xl:pt-30'>
        <div className='grid grid-cols-2 md:grid-cols-4  gap-2 xs:gap-3 sm:gap-4 md:gap-5 lg:gap-6 px-2 xs:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-20 pb-10 sm:pb-16 md:pb-20'>
          {[
            { icon: '🍔', label: 'Fast Food' },
            { icon: '🥩', label: 'Non Veg' },
            { icon: '🍰', label: 'Dessert' },
            { icon: '🍸', label: 'Cocktails' },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className='flex items-center hover:scale-103 dark:bg-neutral-600/70 justify-center w-full rounded-full px-2 xs:px-3 sm:px-4 py-2 sm:py-5 border-none shadow-[0px_15px_17px_3px_rgba(0,0,0,0.1)] dark:shadow-[0px_10px_27px_3px_rgba(149,_157,_165,_0.2)] gap-2 xs:gap-3 cursor-pointer transition-all duration-300'
            >
              <div className='h-8 xs:h-10 w-8 xs:w-10 rounded-full border border-black hover:border-red-500 transition-all duration-150 flex items-center justify-center text-xl xs:text-3xl'>
                {icon}
              </div>
              <h1 className='text-sm xs:text-base sm:text-lg md:text-xl lg:text-3xl xl:text-4xl text-[var(--text-light)] dark:text-[var(--text-dark)]'>
                {label}
              </h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Steps;