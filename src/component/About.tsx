import food from "../assets/foodplate.png"
import about1 from "../assets/about1.jpg"
import about2 from "../assets/about2.jpg"
import award from "../assets/award.png"
import sign from "../assets/sign.png"
import { CiCircleCheck } from "react-icons/ci";



interface AboutProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const About : React.FC<AboutProps> = ({ darkMode }) => {
  return (
    <div className={`${darkMode && "dark" }`}>
      <main className='bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] flex flex-col items-center'>
         {/* top */}
    <div className=' flex items-center flex-col pt-25 '>
      <h1 className='text-stroke text-4xl xs:text-5xl sm:text-6xl font-bold font-serif text-[var(--text-light)] dark:text-[var(--text-dark)]'>ABOUT US</h1>
      <div className="w-50 h-1 bg-orange-400 mx-auto my-4"></div>

    <div className="text-[var(--text-light)] text:bg-[var(--text-dark)] grid grid-cols-1 lg:grid-cols-2 gap-10 w-full py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-60 mx-auto">
      
      {/* Image Section */}
      <div className="flex items-center justify-center">
        <img src={food} alt="food plate" className="w-full max-w-[400px] sm:max-w-[450px]" />
      </div>

      {/* Text Section */}
      <div className='flex flex-col gap-5'>
        <h1 className='font-bold text-3xl sm:text-4xl lg:text-5xl font-serif  text-[var(--text-light)] dark:text-[var(--text-dark)]'>
          Food Is An Important Part Of Balanced Diet
        </h1>

        <p className='font-light text-sm sm:text-md mt-2 sm:mt-4 dark:text-[var(--text-secondary)] dark:text-[var(--darkgray-2)]'>
        Some padding is added to the combined layout. Every toast is supported by vitality. Let it be connected to the wise, both with hard edges and pure result. Try to be with the chosen one or yourself with balanced energy in life.
        </p>

        <p className='font-light text-sm sm:text-md dark:text-[var(--text-secondary)] dark:text-[var(--darkgray-2)]'>
          Some support grows through the gathering. Every drink should support life. Let the wise man be free from stress, let the thorn be set aside, and the outcome be pure. He who wants, should pursue the very essence of development with me.
        </p>

        {/* Stats Section */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4'>
          <div className='flex flex-col items-center justify-center shadow-[0px_0px_48px_-7px_rgba(0,_0,_0,_0.1)] p-6 rounded-2xl w-full'>
            <h1 className='font-bold text-3xl sm:text-4xl text-[var(--accent-color)]'>500+</h1>
            <h3 className='text-lg sm:text-2xl text-center dark:text-[var(--text-dark)]'>Food Delivered</h3>
          </div>
          <div className='flex flex-col items-center justify-center shadow-[0px_0px_48px_-7px_rgba(0,_0,_0,_0.1)] p-6 rounded-2xl w-full'>
            <h1 className='font-bold text-3xl sm:text-4xl text-[var(--accent-color)]'>300+</h1>
            <h3 className='text-lg sm:text-2xl text-center dark:text-[var(--text-dark)]'>Satisfied</h3>
          </div>
          <div className='flex flex-col items-center justify-center shadow-[0px_0px_48px_-7px_rgba(0,_0,_0,_0.1)] p-6 rounded-2xl w-full'>
            <h1 className='font-bold text-3xl sm:text-4xl text-[var(--accent-color)]'>50+</h1>
            <h3 className='text-lg sm:text-2xl text-center dark:text-[var(--text-dark)]'>Experience</h3>
          </div>
        </div>
      </div>
    </div>
    </div>
               
               {/* below */}
    <div className='flex items-center flex-col '>
    <div className=" grid grid-cols-1 lg:grid-cols-2 gap-10 w-full py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-60 mx-auto">

       
      {/* Text Section */}
      <div className='flex flex-col gap-5'>
        <h1 className='font-bold text-3xl sm:text-4xl lg:text-5xl font-serif  text-[var(--text-light)] dark:text-[var(--text-dark)]'>
        We Had Such Delicious Dishes Every Time        </h1>

        <p className='font-light text-sm sm:text-md mt-2 sm:mt-4 dark:text-[var(--text-secondary)] dark:text-[var(--darkgray-2)]'>
        The vestibule of the hall, which is a prominent feature, is located near the arch. It is adorned with a curved surface, which, when seen in the light, creates a dynamic atmosphere. The beams of light penetrate the fabric of the room, illuminating the surroundings and casting shadows on the walls.        </p>

        <p className='font-light text-sm sm:text-md dark:text-[var(--text-secondary)] dark:text-[var(--darkgray-2)]'>
        The internal features of the space also contribute significantly to the overall aesthetic, where movement can be seen in the shifting shapes of the decorations. Walls that might seem rigid at first glance are softened by subtle patterns and varying tones.
        </p>

        {/* Stats Section */}
        <div className='flex gap-6 mt-4'>
           <div>
            <img src={award} alt="" />
           </div>
           <div className='flex flex-col'>
             <img src={sign} alt="" />
               <h1 className='text-[var(--accent-color)] font-bold  text-2xl'> RESTU</h1>
               <p className='font-bold text-[var(--text-light)] dark:text-[var(--text-dark)]'>Best Award 2020</p>
           </div>
           
        </div>
      </div>
       {/* Image Section */}
     <div className="flex items-center justify-center">
        <img src={about1} alt="food plate" className="w-full max-w-[400px] sm:max-w-[450px]" />
      </div>
    </div>
    </div>

            {/* next below */}

            <div className='flex items-center flex-col '>
    <div className=" grid grid-cols-1 lg:grid-cols-2 gap-10 w-full py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-60 mx-auto">
 
   {/* Image Section */}
      <div>
        <img src={about2} alt="food plate" className="w-full rounded-3xl" />
      </div>
       
      {/* Text Section */}
      <div className='flex flex-col gap-5'>
        <h1 className='font-bold text-3xl sm:text-4xl lg:text-5xl font-serif  text-[var(--text-light)] dark:text-[var(--text-dark)]'>
        Choose The Best Quality Food For You     </h1>

        <p className='font-light text-sm sm:text-md mt-2 sm:mt-4 dark:text-[var(--text-secondary)] dark:text-[var(--darkgray-2)]'>
        When selecting food, prioritize whole, nutrient-dense options that support your health. Focus on fresh fruits, vegetables, and lean proteins. Avoid overly processed items and choose foods that nourish both your body and mind.</p>
        <p className='dark:text-[var(--text-secondary)] dark:text-[var(--darkgray-2)] flex items-center gap-2'><CiCircleCheck className='text-[var(--accent-color)]'/>Choose fresh, whole foods that are rich in vitamins and minerals.</p>
        <p className='dark:text-[var(--text-secondary)] dark:text-[var(--darkgray-2)] flex items-center gap-2'><CiCircleCheck className='text-[var(--accent-color)]'/>Opt for lean proteins, healthy fats, and fiber-rich grains.</p>
        <p className='dark:text-[var(--text-secondary)] dark:text-[var(--darkgray-2)] flex items-center gap-2'><CiCircleCheck className='text-[var(--accent-color)]'/>Minimize processed foods, added sugars, and artificial ingredients.



</p>

      </div>
     
    </div>
    </div>
    
    </main>
    </div>
    
  )
}

export default About
