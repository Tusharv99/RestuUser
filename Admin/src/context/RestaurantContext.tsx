import { createContext, useContext, useEffect, useState } from 'react';
import { MenuItem, CATEGORIES } from '../types/types';

type RestaurantContextType = {
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  deleteMenuItem: (id: string) => void;
  updateMenuItem: (id: string, updatedItem: Omit<MenuItem, 'id'>) => void;
  categories: typeof CATEGORIES;
};

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

export const RestaurantProvider = ({ children }: { children: React.ReactNode }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('menuItems');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
  }, [menuItems]);

  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const newItem = {
      ...item,
      id: Date.now().toString(),
    };
    setMenuItems([...menuItems, newItem]);
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  const updateMenuItem = (id: string, updatedItem: Omit<MenuItem, 'id'>) => {
    setMenuItems(
      menuItems.map(item => (item.id === id ? { ...updatedItem, id } : item))
    );
  };

  return (
    <RestaurantContext.Provider
      value={{
        menuItems,
        addMenuItem,
        deleteMenuItem,
        updateMenuItem,
        categories: CATEGORIES,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurant = () => {
  const context = useContext(RestaurantContext);
  if (context === undefined) {
    throw new Error('useRestaurant must be used within a RestaurantProvider');
  }
  return context;
};