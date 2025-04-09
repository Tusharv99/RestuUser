import React from 'react'
import step1 from "../assets/step1.webp"
import step2 from "../assets/step2.webp"
import step3 from "../assets/step3.webp"
import step4 from "../assets/step4.webp"
const Steps = () => {
  return (
    <div className='w-full h-screen px-20 flex flex-col lg:flex-col lg:justify-between lg:px-50 pt-10 lg:pt-20'>


                             {/* highlights */}
       
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-10 md:px-16 lg:px-20'>
       {[
    { icon: '🍔', label: 'Fast Food' },
    { icon: '🥩', label: 'Non Veg' },
    { icon: '🍰', label: 'Dessert' },
    { icon: '🍸', label: 'Cocktails' },
   ].map(({ icon, label }) => (
    <div
      key={label}
      className='flex items-center justify-center w-full sm:w-auto rounded-full px-4 py-3 sm:px-6 sm:py-4 border-none shadow-[0px_15px_17px_3px_rgba(0,0,0,0.1)] gap-3 cursor-pointer transition-all duration-300'
    >
      <div className='h-12 w-12 rounded-full border border-black hover:border-red-500 transition-all duration-150 flex items-center justify-center text-2xl'>
        {icon}
      </div>
      <h1 className='text-xl sm:text-2xl md:text-4xl lg:text-4xl'>{label}</h1>
    </div>
  ))}
</div>


                              {/* steps */}

                              <div className="mt-20 flex flex-col justify-center items-center px-4 w-full">
  <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center">
    Easy Order Steps
  </h1>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-10 w-full max-w-7xl">
    {/* Step 1 */}
    <div className="flex flex-col items-center text-center mt-10">
      <h6 className="text-xl sm:text-2xl md:text-3xl font-semibold">
        Select your <br /> Restaurant
      </h6>
      <img src={step1} alt="step1" className="w-32 sm:w-40 md:w-48 object-contain" />
    </div>

    {/* Step 2 */}
    <div className="flex flex-col items-center text-center ">
      <img src={step2} alt="step2" className="w-32 sm:w-40 md:w-48 object-contain" />
      <h6 className="text-xl sm:text-2xl md:text-3xl font-semibold">
        Select your Dish
      </h6>
    </div>

    {/* Step 3 */}
    <div className="flex flex-col items-center text-center mt-17">
      <h6 className="text-xl sm:text-2xl md:text-3xl font-semibold">
        Pay Cash/Online
      </h6>
      <img src={step3} alt="step3" className="w-32 sm:w-40 md:w-48 object-contain" />
    </div>

    {/* Step 4 */}
    <div className="flex flex-col items-center text-center ">
      <img src={step4} alt="step4" className="w-32 sm:w-40 md:w-48 object-contain" />
      <h6 className="text-xl sm:text-2xl md:text-3xl font-semibold">
        Enjoy Your Meal
      </h6>
    </div>
  </div>
</div>


    </div>
  )
}

export default Steps