import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GAMES } from '../data/games';
import { GameCard } from '../components/GameCard';
import { LayoutGrid, Filter } from 'lucide-react';

export const GenrePage = () => {
  // Получаем название жанра из URL (например, /genre/Шутер)
  const { genreName } = useParams();

  // Фильтруем игры: проверяем, есть ли выбранный жанр в массиве тегов игры
  // Используем toLowerCase для безопасности сравнения
  const filteredGames = GAMES.filter(game =>
    game.tags.some(tag => tag.toLowerCase() === genreName.toLowerCase())
  );

  return (
    <div className="bg-novaDark min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Хедер страницы */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
        >
          <div>
            <div className="flex items-center gap-2 text-novaBlue mb-2">
              <Filter size={16} />
              <span className="text-sm font-bold uppercase tracking-widest">Категория</span>
            </div>
            <h1 className="text-5xl font-black text-white uppercase italic tracking-tighter">
              {genreName} <span className="text-novaBlue">Игры</span>
            </h1>
          </div>
          
          <div className="text-novaGray bg-novaCard px-4 py-2 rounded-lg border border-white/5 flex items-center gap-3">
            <LayoutGrid size={20} />
            <span className="font-medium">Найдено игр: {filteredGames.length}</span>
          </div>
        </motion.div>

        {/* Сетка игр */}
        {filteredGames.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8"
          >
            {filteredGames.map((game, index) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GameCard game={game} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Состояние, если ничего не найдено */
          <div className="flex flex-col items-center justify-center py-40 border-2 border-dashed border-white/5 rounded-3xl">
            <div className="bg-novaCard p-6 rounded-full mb-6">
              <Filter size={48} className="text-novaGray opacity-20" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Игры не найдены</h2>
            <p className="text-novaGray">В категории "{genreName}" пока нет доступных товаров.</p>
          </div>
        )}
      </div>
    </div>
  );
};