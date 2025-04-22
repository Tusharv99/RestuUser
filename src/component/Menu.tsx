import React from 'react'
import { useMenu } from '../context/MenuContext'
import { CiStar } from "react-icons/ci";
import { FaAngleRight } from "react-icons/fa6";

import { Pagination,  PaginationContent,  PaginationItem,  PaginationLink,  PaginationNext, PaginationPrevious } from "../components/ui/pagination"
import { Link } from 'react-router-dom';


type MenuProps = {
  darkMode: boolean;
  foodData: {
    id: number;
    name: string;
    price: number;
    rating: number;
    image: string;
    category: string;
    description: string;
  }[];
};

export const Menu = ({ darkMode, foodData }: MenuProps) => {
  const { 
    selectedCategory, 
    setSelectedCategory, 
    currentPage, 
    setCurrentPage, 
    itemsPerPage 
  } = useMenu();

  const categories = [...new Set(foodData.map(item => item.category))];
  const filteredItems = foodData.filter(item => item.category === selectedCategory);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className={`${darkMode && "dark"}`}>
      <div className="bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] pb-6 xs:pb-8 sm:pb-10 pt-20 xs:pt-20 sm:pt-24 min-h-screen">
        <div className="max-w-full mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10">
          <div className="relative mb-4 xs:mb-5 sm:mb-6 w-full flex items-center justify-center overflow-hidden">
            <div className="relative z-10 text-center px-2 xs:px-4">
              <h1 className="text-stroke text-4xl xs:text-5xl sm:text-6xl font-bold font-serif text-[var(--text-light)] dark:text-[var(--text-dark)]">
                OUR MENU
              </h1>
              <div className="w-50 h-1 bg-orange-400 mx-auto my-4"></div>
              <p className="text-[var(--text-secondary)] dark:text-[var(--darkgray-2)] max-w-md xs:max-w-lg sm:max-w-xl mx-auto text-xs sm:text-sm xs:text-base mt-2 xs:mt-3">
                Explore our delectable menu, crafted to satisfy every craving.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 px-30">
            <div className="w-full md:w-1/4">
              <div className="bg-[var(--card-bg-light)] dark:bg-[var(--card-bg-dark)] rounded-lg p-4 outline-2 outline-offset-2 outline-dashed ">
                <div className='bg-orange-500 mb-4 px-4 py-2 rounded-2xl flex  items-center justify-center'>
                <h2 className="font-bold text-lg  text-[var(--text-light)] dark:text-[var(--text-dark)]">Our Food Categories</h2>
                </div>
                <ul className="">
                  {categories.map(category => (
                    <li key={category}>
                      <button
                        onClick={() => {
                          setSelectedCategory(category);
                          setCurrentPage(1);
                        }}
                        className={`w-full text-left px-3 py-2 flex items-center gap-4 rounded-md  transition-all  cursor-pointer ${
                          selectedCategory === category 
                            ? ' text-orange-500 text-2xl' 
                            : 'text-[var(--text-secondary)] dark:text-[var(--text-secondary)]]'
                        }`}
                      >
                        <FaAngleRight/>{category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="w-full md:w-3/4">
              <h2 className="text-2xl font-semibold mb-4 mt-4 text-center text-[var(--text-light)] dark:text-[var(--text-dark)]">
                {selectedCategory}
              </h2>
              
              {filteredItems.length === 0 ? (
                <p className="text-[var(--text-secondary)] dark:text-[var(--darkgray-2)]">
                  No items found in this category.
                </p>
              ) : (
                <>
             
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {paginatedItems.map(item => (
                     <Link to={`/item/${item.id}`} key={item.id} className="block">
                      <div 
                        key={item.id} 
                        className="bg-[var(--card-bg)] dark:bg-[var(--card-bg)] rounded-lg overflow-hidden  shadow-md hover:shadow-[0px_0px_26px_0px_rgba(149,_157,_165,_0.2)] dark:shadow-[0px_0px_26px_0px_rgba(149,_157,_165,_0.2)]"
                      >
                        <div className="flex">
                          <div className="w-1/3">
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          <div className="w-2/3 p-4">
                            <div className="flex justify-between items-start">
                              <h3 className="font-bold text-lg text-[var(--text-light)] dark:text-[var(--text-dark)]">
                                {item.name}
                              </h3>
                              <span className="text-[var(--accent-color)] dark:text-[var(--accent-dark)]  font-bold">
                                ₹{item.price}
                              </span>
                            </div>
                            
                            <div className="flex items-center mt-1">
                              <span className=" text-[var(--accent-color)] dark:text-[var(--accent-dark)]"><CiStar/></span>
                              <span className="ml-1 text-sm  text-[var(--text-light)] dark:text-[var(--text-dark)]">
                                {item.rating}
                              </span>
                            </div>
                            
                            <p className="text-sm text-[var(--text-light)] dark:text-[var(--darkgray)] mt-2 line-clamp-2">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                        </Link>
                    ))}
                  </div>
                  

                  {totalPages > 1 && (
                    <div className="mt-6">
                      <Pagination>
                        <PaginationContent className='text-[var(--text-light)] dark:text-[var(--text-dark)] '>
                          <PaginationItem>
                            <PaginationPrevious 
                              onClick={() => handlePageChange(currentPage - 1)}
                              disabled={currentPage === 1}
                              className='cursor-pointer'
                            />
                          </PaginationItem>
                          
                          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <PaginationItem key={page}>
                              <PaginationLink
                                isActive={page === currentPage}
                                onClick={() => handlePageChange(page)}
                                 className='cursor-pointer'
                              >
                                {page}
                              </PaginationLink>
                            </PaginationItem>
                          ))}
                          
                          <PaginationItem>
                            <PaginationNext 
                              onClick={() => handlePageChange(currentPage + 1)}
                              disabled={currentPage === totalPages}
                               className='cursor-pointer'
                            />
                          </PaginationItem>
                        </PaginationContent>
                      </Pagination>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu
