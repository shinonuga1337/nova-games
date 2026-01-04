import React from 'react';
import { useApp } from '../context/AppContext';
import { GameCard } from '../components/GameCard';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const Wishlist = () => {
  const { wishlist } = useApp();

  return (
    <div className="min-h-screen bg-novaDark text-white pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black mb-10 flex items-center gap-4 italic uppercase tracking-tighter">
          <Heart className="text-red-500" fill="currentColor" /> Список желаемого
        </h1>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {wishlist.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className="text-center py-40 bg-novaCard rounded-3xl border border-dashed border-white/5">
            <p className="text-novaGray text-xl">Здесь пока пусто. Добавляйте игры, которые планируете купить!</p>
          </div>
        )}
      </div>
    </div>
  );
};