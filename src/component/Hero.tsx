import  { useEffect, useState } from 'react';
import hero1 from '../assets/land1.png';
import hero2 from '../assets/land2.png';
import hero3 from '../assets/land3.png';
import hero4 from '../assets/land4.png';
import hero5 from '../assets/land5.webp';

interface HeroProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const images: string[] = [hero1, hero2, hero3, hero4, hero5];
const Hero : React.FC<HeroProps> = ({ darkMode }) => {
  const [img, setImg] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setImg((prevImg) => (prevImg + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`${darkMode && "dark"}`}>
      <main className='bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] w-full px-4 xs:px-6 sm:px-10 md:px-16 lg:px-20 xl:px-40 pt-20 sm:pt-20 md:pt-23 lg:pt-26 xl:pt-36 flex flex-col lg:flex-row items-center justify-between'>
        {/* Left side */}
        <div className='text-center lg:text-left lg:w-1/2 px-2 xs:px-4 mb-4 lg:mb-0 lg:mr-4 flex flex-col'>
          <h1 className='font-bold text-shadow-md text-shadow-orange-300 text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-[var(--accent-color)]'>
            Enjoy Our Delicious Meal
          </h1>
          <p className='text-sm xs:text-base sm:text-lg font-light mt-2 xs:mt-3 sm:mt-4 dark:text-[var(--darkgray)]'>
            Indulge in exceptional flavors that satisfy every craving. Whether for comfort or celebration, our dishes are crafted to delight you in every bite.
          </p>
        </div>

        {/* Right side */}
        <div className="flex justify-center items-center mt-4 sm:mt-6 md:mt-8 lg:mt-0">
          <div className="h-[200px] xs:h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] xl:h-[600px] w-full xs:w-[300px] sm:w-[400px] md:w-[500px] lg:w-[600px] xl:w-[800px] overflow-hidden p-2 xs:p-4 sm:p-6 md:p-8 lg:p-10 flex justify-center items-center">
            <img
              src={images[img]}
              alt="food images"
              className="object-contain w-full h-full transition-all ease-in duration-500"
            />
          </div>
        </div>
      </main>
    </div>
  );
};
export default Hero