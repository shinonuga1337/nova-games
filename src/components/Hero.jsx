import React from 'react';
import { motion } from 'framer-motion';
import { Play, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const Hero = ({ game }) => {
  const { toggleWishlist, wishlist } = useApp();
  
  if (!game) return null;

  const isWishlisted = wishlist.find(g => g.id === game.id);

  // Путь к твоему локальному видео (из папки public)
  const localVideo = "/videos/marvel_rivals.mp4";

  return (
    <div className="relative h-[85vh] w-full bg-novaDark overflow-hidden">
      {/* Видео-фон: Локальный файл, работает бесконечно */}
      <video 
        src={localVideo} 
        autoPlay 
        muted 
        loop 
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-50 shadow-inner"
        onCanPlay={(e) => e.target.play()} // Дополнительная страховка запуска
      />

      {/* Слой-заглушка: если видео вдруг не загрузится, будет красивый темный фон */}
      <div className="absolute inset-0 bg-novaDark/20" />

      {/* Градиенты */}
      <div className="absolute inset-0 bg-gradient-to-r from-novaDark via-novaDark/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-novaDark via-transparent to-transparent" />

      <div className="relative z-10 flex flex-col justify-center h-full max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-novaBlue text-white text-[10px] font-black px-3 py-1 rounded mb-4 tracking-widest uppercase">
            В центре внимания
          </span>
          
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 leading-none tracking-tighter italic uppercase">
            {game.title}
          </h1>
          
          <p className="max-w-xl text-novaGray text-lg md:text-xl mb-10 line-clamp-3 leading-relaxed">
            {game.description}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link 
              to={`/game/${game.id}`}
              className="flex items-center gap-3 bg-white text-black hover:bg-novaBlue hover:text-white px-10 py-4 rounded-xl font-black transition-all transform hover:scale-105 active:scale-95 shadow-xl"
            >
              <Play size={20} fill="currentColor" /> КУПИТЬ СЕЙЧАС
            </Link>
            
            <button 
              onClick={() => toggleWishlist(game)}
              className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold transition-all backdrop-blur-md border border-white/10 ${
                isWishlisted ? 'bg-red-500 text-white' : 'bg-white/5 text-white hover:bg-white/10'
              }`}
            >
              <Plus size={20} className={isWishlisted ? 'rotate-45 transition-transform' : ''} />
              {isWishlisted ? 'В ЖЕЛАЕМОМ' : 'В СПИСОК ЖЕЛАЕМОГО'}
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-12 flex items-center gap-4 text-white/30">
        <div className="w-12 h-[2px] bg-novaBlue" />
        <span className="text-xs font-bold tracking-widest uppercase">Trending Now</span>
      </div>
    </div>
  );
};