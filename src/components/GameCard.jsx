import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

export const GameCard = ({ game }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -10, scale: 1.02 }}
      className="relative bg-novaCard rounded-xl overflow-hidden game-card-shadow group border border-white/5"
    >
      <Link to={`/game/${game.id}`}>
        <div className="relative h-48 overflow-hidden">
          <AnimatePresence>
            {isHovered ? (
              <motion.video 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                src={game.trailer} autoPlay muted loop 
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <img src={game.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={game.title} />
            )}
          </AnimatePresence>
        </div>
        
        <div className="p-4 bg-gradient-to-b from-novaCard to-black/50">
          <h3 className="text-white font-bold text-lg truncate mb-1">{game.title}</h3>
          <div className="flex justify-between items-center">
            <span className="text-xs text-novaGray uppercase font-bold tracking-widest">{game.genre}</span>
            <span className="text-novaBlue font-black">{game.isFree ? "FREE" : `$${game.price}`}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};