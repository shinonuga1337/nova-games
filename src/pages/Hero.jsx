import { motion } from 'framer-motion';
import { Play, Info } from 'lucide-react';

export const Hero = ({ game }) => {
  if (!game) return null;

  return (
    <div className="relative h-[85vh] w-full overflow-hidden bg-black">
      {/* Видео-фон */}
      <video 
        src={game.trailer} 
        autoPlay muted loop 
        className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
      />
      
      {/* Слой градиента (тот самый hero-gradient из CSS) */}
      <div className="absolute inset-0 hero-gradient" />

      <div className="relative z-10 flex flex-col justify-center h-full max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-7xl font-black text-white italic tracking-tighter uppercase mb-4">
            {game.title}
          </h1>
          <p className="text-novaGray text-xl max-w-2xl mb-8 leading-relaxed">
            {game.description}
          </p>
          
          <div className="flex gap-5">
            <button className="bg-novaBlue hover:bg-blue-400 text-white px-10 py-4 rounded-xl font-black transition-all flex items-center gap-3 transform hover:scale-105">
              <Play size={24} fill="white" /> КУПИТЬ
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-10 py-4 rounded-xl font-bold transition-all border border-white/10">
              ПОДРОБНЕЕ
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};