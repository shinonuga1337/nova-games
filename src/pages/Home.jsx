import { Hero } from '../components/Hero';
import { GameCard } from '../components/GameCard';
import { GAMES } from '../data/games';

export const Home = () => {
  return (
    <div className="bg-[#0b0e14] min-h-screen text-white">
      <Hero game={GAMES[0]} /> {/* Первая игра — актуальная в Hero */}
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <span className="w-1 h-8 bg-blue-600 rounded-full"></span>
          АКТУАЛЬНОЕ СЕЙЧАС
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {GAMES.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </main>
    </div>
  );
};