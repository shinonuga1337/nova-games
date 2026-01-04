import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, CreditCard, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

export const Cart = () => {
  const { cart, removeFromCart, buyGames } = useApp();

  const totalPrice = cart.reduce((acc, game) => acc + (game.price || 0), 0).toFixed(2);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-novaDark text-white flex flex-col items-center justify-center p-6">
        <ShoppingBag size={80} className="text-novaGray opacity-20 mb-6" />
        <h2 className="text-3xl font-bold mb-2">Ваша корзина пуста</h2>
        <p className="text-novaGray mb-8">Самое время добавить в неё что-нибудь крутое!</p>
        <Link to="/" className="bg-novaBlue hover:bg-blue-500 px-8 py-3 rounded-full font-bold transition">
          В МАГАЗИН
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-novaDark text-white pt-24 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-black mb-10 flex items-center gap-4">
          <ShoppingBag className="text-novaBlue" /> КОРЗИНА
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cart.map((game) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-novaCard p-4 rounded-xl border border-white/5 flex items-center gap-4"
                >
                  <img src={game.image} alt="" className="w-32 h-20 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{game.title}</h3>
                    <p className="text-novaBlue font-bold">{game.isFree ? "Бесплатно" : `$${game.price}`}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(game.id)}
                    className="p-3 hover:bg-red-500/10 hover:text-red-500 rounded-full transition text-novaGray"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="bg-novaCard p-6 rounded-2xl border border-white/5 h-fit sticky top-24">
            <h3 className="text-xl font-bold mb-6">Итого</h3>
            <div className="flex justify-between mb-4 text-novaGray">
              <span>Товары ({cart.length})</span>
              <span>${totalPrice}</span>
            </div>
            <div className="h-px bg-white/5 mb-6" />
            <div className="flex justify-between mb-8">
              <span className="text-xl font-bold">К оплате</span>
              <span className="text-xl font-black text-novaBlue">${totalPrice}</span>
            </div>
            <button 
              onClick={() => {
                buyGames();
                alert("Спасибо за покупку! Игры добавлены в библиотеку.");
              }}
              className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all"
            >
              <CreditCard size={20} /> ОПЛАТИТЬ СЕЙЧАС
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};