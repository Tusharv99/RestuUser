import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type PortionType = 'Small' | 'Medium' | 'Large';

interface CartItem {
  id: number;
  name: string;
  price: number;
  description:string,
  originalPrice: number;
  quantity: number;
  image: string;
  portion: PortionType;
  priceMultiplier: number;
 
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity' | 'portion' | 'priceMultiplier' | 'originalPrice'>) => void;
  updateQuantity: (id: number, quantity: number) => void;
  removeFromCart: (id: number) => void;
  updateItemPortion: (id: number, portion: PortionType, priceMultiplier: number) => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  toggleCart: () => void;
  isCartLoading:boolean

}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCartLoading, setIsCartLoading] = useState(false);



  // Load cart from localStorage when the component mounts
  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  // Save cartItems to localStorage whenever it changes
  useEffect(() => {
    if (cartItems.length > 0) {
      localStorage.setItem('cart', JSON.stringify(cartItems));
    } else {
      localStorage.removeItem('cart'); // Clean up localStorage when cart is empty
    }
  }, [cartItems]);

  const addToCart = (item: Omit<CartItem, 'quantity' | 'portion' | 'priceMultiplier' | 'originalPrice'>) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevItems.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevItems, { 
        ...item, 
        quantity: 1, 
        portion: 'Medium' as PortionType, // Default to Medium
        priceMultiplier: 1,
        originalPrice: item.price
      }];
    });
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeFromCart = (id: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const updateItemPortion = (id: number, portion: PortionType, priceMultiplier: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { 
          ...item, 
          portion, 
          priceMultiplier,
          price: Math.round((item.originalPrice * priceMultiplier) * 100) / 100 // Round to 2 decimal places
        } : item
      )
    );
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const toggleCart = () => {
    setIsCartLoading(true); // Start loading
    setIsCartOpen(!isCartOpen);
    
    // Simulate loading delay (or replace with actual async operation)
    setTimeout(() => {
      setIsCartLoading(false); // End loading
    }, 300); // Adjust time as needed
  };

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      updateQuantity,
      removeFromCart,
      updateItemPortion,
      totalItems, 
      totalPrice,
      isCartOpen,
      toggleCart,
      isCartLoading
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};