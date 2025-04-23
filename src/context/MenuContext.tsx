import { createContext, useContext, useState, ReactNode } from 'react';

interface MenuContextType {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  itemsPerPage: number;
  sortOption: string;
  setSortOption: (option: string) => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

interface MenuProviderProps {
  children: ReactNode;
}

export const MenuProvider = ({ children }: MenuProviderProps) => {
  // 🟢 Set default category to "All Items"
  const [selectedCategory, setSelectedCategory] = useState<string>('All Items');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;
  const [sortOption, setSortOption] = useState<string>("");

  return (
    <MenuContext.Provider value={{ 
      selectedCategory, 
      setSelectedCategory,
      currentPage,
      setCurrentPage,
      itemsPerPage,
      sortOption,
      setSortOption
    }}>
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = (): MenuContextType => {
  const context = useContext(MenuContext);
  if (context === undefined) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
};
