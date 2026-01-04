import React from 'react';
import { useLocation } from 'react-router-dom';
import { GAMES } from '../data/games';
import { GameCard } from '../components/GameCard';

export const SearchPage = () => {
  const location = useLocation();
  // Вытаскиваем параметр q из URL
  const query = new URLSearchParams(location.search).get('q') || "";

  // Фильтруем игры по названию
  const results = GAMES.filter(game => 
    game.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="pt-32 px-10 min-h-screen bg-novaDark">
      <h1 className="text-3xl font-black text-white mb-8 uppercase italic">
        Результаты по запросу: <span className="text-blue-500">"{query}"</span>
      </h1>
      
      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {results.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-novaGray">
          Ничего не найдено по вашему запросу.
        </div>
      )}
    </div>
  );
};