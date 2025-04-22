import { createContext, useContext, useState, ReactNode } from 'react';

interface MenuContextType {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  itemsPerPage: number;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

interface MenuProviderProps {
  children: ReactNode;
}

export const MenuProvider = ({ children }: MenuProviderProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Chicken');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  return (
    <MenuContext.Provider value={{ 
      selectedCategory, 
      setSelectedCategory,
      currentPage,
      setCurrentPage,
      itemsPerPage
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

