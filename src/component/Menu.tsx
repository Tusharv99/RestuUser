import React from 'react'
import { useMenu } from '../context/MenuContext'
import { CiStar } from "react-icons/ci";
import { FaAngleRight } from "react-icons/fa6";
import { RxMixerHorizontal } from "react-icons/rx";

import { Pagination,  PaginationContent,  PaginationItem,  PaginationLink,  PaginationNext, PaginationPrevious }from "../components/ui/pagination"

import {DropdownMenu,DropdownMenuContent,DropdownMenuItem,DropdownMenuTrigger,} from "../components/ui/dropdown-menu"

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
    itemsPerPage,
    sortOption,
    setSortOption
  } = useMenu();

  const categories = ['All Items', ...new Set(foodData.map(item => item.category))];
  
  // Apply sorting based on selected option
  const filteredItems = foodData
  .filter(item => selectedCategory === 'All Items' || item.category === selectedCategory)
  .sort((a, b) => {
    switch (sortOption) {
      case 'price-low-high': return a.price - b.price;
      case 'price-high-low': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      default: return 0;
    }
  });


  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getPaginationRange = (current: number, total: number) => {
    const delta = 2; // Show 2 pages before and after current
    const range: (number | string)[] = [];
    const left = Math.max(2, current - delta);
    const right = Math.min(total - 1, current + delta);
  
    range.push(1);
    if (left > 2) range.push('...');
    for (let i = left; i <= right; i++) range.push(i);
    if (right < total - 1) range.push('...');
    if (total > 1) range.push(total);
  
    return range;
  };
  

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className={`${darkMode && "dark"}`}>
      <div className="bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] pb-4 sm:pb-6 md:pb-8 lg:pb-10 pt-20 sm:pt-20 md:pt-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Header Section */}
          <div className="relative mb-3 sm:mb-4 md:mb-6 w-full flex items-center justify-center overflow-hidden">
            <div className="relative z-10 text-center px-2 sm:px-4">
              <h1 className="text-stroke text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-[var(--text-light)] dark:text-[var(--text-dark)]">
                OUR MENU
              </h1>
              <div className="w-32 sm:w-40 md:w-48 h-1 bg-orange-400 mx-auto my-2 sm:my-3 md:my-4"></div>
              <p className="text-[var(--text-secondary)] dark:text-[var(--darkgray-2)] max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto text-xs sm:text-sm md:text-base mt-2">
                Explore our delectable menu, crafted to satisfy every craving.
              </p>
            </div>
          </div>
          
          {/* Main Content Area */}
          <div className="flex flex-col md:flex-row gap-4 lg:gap-6">
            {/* Categories Sidebar */}
            <div className="w-full absolute md:w-1/4 md:sticky md:top-24">
              <div className="bg-[var(--card-bg-light)] dark:bg-[var(--card-bg-dark)] rounded-lg p-3 sm:p-4 outline-1 sm:outline-2 outline-offset-2 outline-dashed">
                <div className='bg-orange-500 mb-3 sm:mb-4 px-2 sm:px-4 py-2 rounded-xl sm:rounded-2xl flex items-center justify-center'>
                  <h2 className="font-bold text-base sm:text-lg text-white">Our Food Categories</h2>
                </div>
                <ul className="flex flex-row md:flex-col flex-wrap gap-1">
                  {categories.map(category => (
                    <li key={category} className="w-auto md:w-full">
                      <button
                        onClick={() => {
                          setSelectedCategory(category);
                          setCurrentPage(1);
                        }}
                        className={`w-full text-left px-2 sm:px-3 py-1 sm:py-2 flex items-center gap-2 sm:gap-4 rounded-md transition-all cursor-pointer ${
                          selectedCategory === category 
                            ? 'text-orange-500 text-xl sm:text-2xl' 
                            : 'text-[var(--text-secondary)] dark:text-[var(--text-secondary)] text-sm sm:text-base'
                        }`}
                      >
                        <FaAngleRight className={`flex-shrink-0 ${selectedCategory === category ? 'text-xl sm:text-2xl' : ''}`} />
                        <span className="truncate">{category}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Menu Items Section */}
            <div className="w-full md:w-3/4">
              <div className="flex justify-end items-center mb-3 md:mb-4 mt-4">
                {/* <h2 className="text-xl sm:text-2xl font-semibold text-[var(--text-light)] dark:text-[var(--text-dark)]">
                  {selectedCategory}
                </h2> */}
                
                {/* Filter hai pirce ke liye  */}
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-2  px-3 py-1 rounded-md text-sm sm:text-base hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <RxMixerHorizontal className='text-[var(--text-light)] dark:text-[var(--text-dark)]'/>
                    <span className='text-[var(--text-light)] dark:text-[var(--text-dark)]'>
                      {sortOption === 'price-low-high' && 'Price: Low to High'}
                      {sortOption === 'price-high-low' && 'Price: High to Low'}
                      {sortOption === 'rating' && 'Top Rated'}
                      {!sortOption && 'Sort By'}
                    </span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className=" dark:bg-[var(--Dark-card-bg)] border dark:border-gray-700">
                    <DropdownMenuItem 
                      className="cursor-pointer focus:bg-orange-100 dark:focus:bg-gray-700"
                      onClick={() => setSortOption('')}
                    >
                      Relevance
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      className="cursor-pointer focus:bg-orange-100 dark:focus:bg-gray-700"
                      onClick={() => setSortOption('price-low-high')}
                    >
                      Price: Low to High
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      className="cursor-pointer focus:bg-orange-100 dark:focus:bg-gray-700"
                      onClick={() => setSortOption('price-high-low')}
                    >
                      Price: High to Low
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      className="cursor-pointer focus:bg-orange-100 dark:focus:bg-gray-700"
                      onClick={() => setSortOption('rating')}
                    >
                      Top Rated
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              
              {filteredItems.length === 0 ? (
                <p className="text-[var(--text-secondary)] dark:text-[var(--darkgray-2)] text-center">
                  No items found in this category.
                </p>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {paginatedItems.map(item => (
                      <Link to={`/item/${item.id}`} key={item.id} className="block">
                        <div 
                          className="bg-[var(--card-bg)] dark:bg-[var(--card-bg)] rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
                        >
                          <div className="flex">
                            <div className="w-1/3 h-auto">
                              <img 
                                src={item.image} 
                                alt={item.name} 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            
                            <div className="w-2/3 p-2 sm:p-3 md:p-4">
                              <div className="flex justify-between items-start">
                                <h3 className="font-bold text-sm sm:text-base md:text-lg text-[var(--text-light)] dark:text-[var(--text-dark)] line-clamp-1">
                                  {item.name}
                                </h3>
                                <span className="text-[var(--accent-color)] dark:text-[var(--accent-dark)] font-bold text-sm sm:text-base ml-2 flex-shrink-0">
                                  ₹{item.price}
                                </span>
                              </div>
                              
                              <div className="flex items-center mt-1">
                                <span className="text-[var(--accent-color)] dark:text-[var(--accent-dark)]"><CiStar size={16}/></span>
                                <span className="ml-1 text-xs sm:text-sm text-[var(--text-light)] dark:text-[var(--text-dark)]">
                                  {item.rating}
                                </span>
                              </div>
                              
                              <p className="text-xs sm:text-sm text-[var(--text-light)] dark:text-[var(--darkgray)] mt-1 sm:mt-2 line-clamp-2">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  
                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-4 sm:mt-6 overflow-x-auto">
                      <Pagination>
                        <PaginationContent className='text-[var(--text-light)] dark:text-[var(--text-dark)] text-xs sm:text-sm'>
                          <PaginationItem>
                            <PaginationPrevious 
                              onClick={() => handlePageChange(currentPage - 1)}
                              disabled={currentPage === 1}
                              className='cursor-pointer'
                            />
                          </PaginationItem>
                          
                          {getPaginationRange(currentPage, totalPages).map((page, idx) => (
                           <PaginationItem key={idx}>
                             {page === '...' ? (
                               <span className="px-2">...</span>
                             ) : (
                               <PaginationLink
                                 isActive={page === currentPage}
                                 onClick={() => handlePageChange(Number(page))}
                                 className="cursor-pointer"
                               >
                                 {page}
                               </PaginationLink>
                             )}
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

export default Menu;