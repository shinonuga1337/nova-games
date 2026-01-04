import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [library, setLibrary] = useState([GAMES[1]]); // CS2 уже в библиотеке для примера

  const addToCart = (game) => !cart.find(g => g.id === game.id) && setCart([...cart, game]);
  const removeFromCart = (id) => setCart(cart.filter(g => g.id !== id));
  
  const toggleWishlist = (game) => {
    if (wishlist.find(g => g.id === game.id)) {
      setWishlist(wishlist.filter(g => g.id !== game.id));
    } else {
      setWishlist([...wishlist, game]);
    }
  };

  const buyGames = () => {
    setLibrary([...library, ...cart]);
    setCart([]);
  };

  return (
    <AppContext.Provider value={{ cart, wishlist, library, addToCart, removeFromCart, toggleWishlist, buyGames }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
import { GAMES } from '../data/games';