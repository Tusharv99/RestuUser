import React, { useEffect, useState } from 'react';
import { FaMapMarkerAlt, FaChevronDown } from 'react-icons/fa';
import hero1 from '../assets/hero1.webp';
import hero2 from '../assets/hero2.webp';
import hero3 from '../assets/hero3.webp';
import hero4 from '../assets/hero4.webp';
import hero5 from '../assets/hero5.webp';


const images: string[] = [hero1, hero2, hero3, hero4, hero5];

const Hero = () => {
  const [img, setImg] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setImg((prevImg) => (prevImg + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const [location, setLocation] = useState('Hyderabad');
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLocationChange = (newLocation) => {
    setLocation(newLocation);
    setShowDropdown(false);
  };

  const cities = ['Hyderabad', 'Ahmedabad', 'Mumbai', 'Delhi', 'Bangalore'];

  return (
    <main className='w-full px-20 flex flex-col lg:flex-row items-center lg:justify-between lg:px-40 pt-10 lg:pt-20'>
      {/* Left side */}
      <div className='text-center lg:text-left lg:w-1/2 px-4 mb-0 lg:mr-4 flex flex-col'>
        <h1 className='font-bold text-8xl font-serif text-stroke'>Enjoy Our Delicious Meal</h1>
        <p className='text-sm mt-2'>
          From time to time and in times of need, before all else, in the forefront. Move forward with determination, not hesitation; face challenges boldly, even when the path is uncertain.
        </p>
        <div className="flex items-center justify-center w-[80%] mt-2">
          <div className="bg-white rounded-full shadow-lg flex items-center justify-between w-full">
            <div className="relative flex items-center">
              <button
                className="flex items-center gap-1 pl-4 pr-2 py-3 text-gray-700 font-medium"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <span>{location}</span>
                <FaChevronDown className="text-gray-500 ml-1" />
              </button>

              {showDropdown && (
                <div className="absolute top-12 left-0 bg-white shadow-lg rounded-lg z-10 w-48">
                  {cities.map((city) => (
                    <button
                      key={city}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                      onClick={() => handleLocationChange(city)}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center border-l border-gray-200 flex-grow">
              <FaMapMarkerAlt className="text-orange-500" />
              <input
                type="text"
                placeholder="Drop Your Location"
                className="text-gray-700 w-full focus:outline-none placeholder:text-sm"
              />
            </div>

            <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-full px-6 py-4 transition duration-200 cursor-pointer">
              Find Restaurant
            </button>
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="flex justify-center items-center">
        <div className="h-[600px] w-[800px] overflow-hidden  p-10 flex justify-center items-center">
          <img
            src={images[img]}
            alt="food images"
            className="object-contain w-full h-full transition-all ease-in duration-500"
          />
        </div>
      </div>

    </main>
  );
};

export default Hero;
