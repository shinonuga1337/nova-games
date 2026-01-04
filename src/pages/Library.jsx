import React from 'react';
import { useApp } from '../context/AppContext';
import { Play, Download } from 'lucide-react';
import { motion } from 'framer-motion';

export const Library = () => {
  const { library } = useApp();

  return (
    <div className="min-h-screen bg-novaDark text-white pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black mb-10 italic uppercase tracking-tighter">Моя Библиотека</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {library.map((game, index) => (
            <motion.div 
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex bg-novaCard rounded-2xl overflow-hidden border border-white/5 group"
            >
              <img src={game.image} alt="" className="w-48 h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{game.title}</h3>
                  <p className="text-novaGray text-sm italic">{game.genre}</p>
                </div>
                <div className="flex gap-3 mt-6">
                  <button className="flex-1 bg-white text-black py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-novaBlue hover:text-white transition">
                    <Play size={18} fill="currentColor" /> ИГРАТЬ
                  </button>
                  <button className="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition text-novaGray">
                    <Download size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {library.length === 0 && (
          <div className="text-center py-40">
            <p className="text-novaGray">У вас пока нет купленных игр.</p>
          </div>
        )}
      </div>
    </div>
  );
};