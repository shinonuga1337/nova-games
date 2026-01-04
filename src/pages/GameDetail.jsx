import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ThumbsUp, ShoppingCart, CheckCircle, Star as StarIcon, Users } from 'lucide-react'; // добавил StarIcon для отзывов
import { GAMES } from '../data/games';
import { useApp } from '../context/AppContext';
import { getYoutubeId } from '../utils/youtube';

export const GameDetail = () => {
  const { id } = useParams();
  const game = GAMES.find(g => g.id === parseInt(id));
  
  // 1. Добавил toggleWishlist и wishlist из контекста
  const { addToCart, library, cart, toggleWishlist, wishlist } = useApp();
  const [ytId, setYtId] = useState(null);

  const isOwned = library.find(g => g.id === game?.id);
  const inCart = cart.find(g => g.id === game?.id);
  
  // 2. Определяем, находится ли игра в списке желаемого
  const isWishlisted = wishlist.find(g => g.id === game?.id);

  useEffect(() => {
    if (game) {
      getYoutubeId(game.title).then(id => setYtId(id));
    }
    window.scrollTo(0, 0);
  }, [game]);

  if (!game) return <div className="pt-40 text-center text-novaGray">Игра не найдена...</div>;

  return (
    <div className="bg-novaDark min-h-screen text-white pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Хедер: Название и Рейтинг */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4">{game.title}</h1>
          <div className="flex items-center gap-6 text-novaGray text-sm font-bold">
            <div className="flex items-center gap-2 border-r border-white/10 pr-6">
              <Star size={18} className="text-yellow-500" fill="currentColor" />
              <span className="text-white text-lg">{game.rating}</span>
              <span className="opacity-50">/ 5.0</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={18} />
              <span className="uppercase tracking-widest">{game.genre}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* ЛЕВАЯ КОЛОНКА: Медиа и Контент */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Трейлер YouTube */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-white/5 shadow-2xl">
              {ytId ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${ytId}`}
                  title="Trailer"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <video src={game.trailer} controls className="w-full h-full object-cover" />
              )}
            </div>

            {/* Описание */}
            <section className="bg-novaCard/50 p-8 rounded-3xl border border-white/5">
              <h2 className="text-xl font-black uppercase italic mb-4 text-novaBlue">Об этой игре</h2>
              <p className="text-novaGray leading-relaxed text-lg">{game.description}</p>
            </section>

            {/* Скриншоты */}
            <div className="grid grid-cols-2 gap-4">
              {game.screenshots?.map((ss, i) => (
                <motion.img 
                  key={i} src={ss} 
                  whileHover={{ scale: 1.02 }}
                  className="rounded-xl border border-white/5 cursor-pointer hover:border-novaBlue/50 transition-all"
                />
              ))}
            </div>

            {/* ОТЗЫВЫ */}
            <section className="space-y-6">
              <h2 className="text-xl font-black uppercase italic flex items-center gap-3">
                <ThumbsUp className="text-novaBlue" /> Рецензии пользователей
              </h2>
              <div className="space-y-4">
                {game.reviews?.map((rev, i) => (
                  <div key={i} className="bg-novaCard p-6 rounded-2xl border-l-4 border-novaBlue">
                    <div className="flex justify-between mb-4">
                      <span className="font-bold text-novaBlue">@{rev.user}</span>
                      <div className="flex gap-1">
                        {[...Array(rev.rating)].map((_, i) => <StarIcon key={i} size={12} fill="currentColor" className="text-yellow-500" />)}
                      </div>
                    </div>
                    <p className="text-gray-300 italic">"{rev.text}"</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ПРАВАЯ КОЛОНКА: Покупка */}
          <div className="space-y-6">
            <div className="bg-novaCard p-6 rounded-3xl border border-white/10 sticky top-28 shadow-2xl">
              <img src={game.image} className="w-full rounded-2xl mb-6 shadow-lg" alt="" />
              
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-novaGray text-xs font-bold uppercase tracking-widest mb-1">Цена издания</p>
                  <p className="text-4xl font-black">{game.isFree ? "FREE" : `$${game.price}`}</p>
                </div>
                {game.isFree && <span className="bg-green-500/10 text-green-500 text-[10px] px-2 py-1 rounded font-bold">LIMITED</span>}
              </div>

              <div className="space-y-3">
                {isOwned ? (
                  <button className="w-full bg-green-500/20 text-green-500 py-4 rounded-xl font-black flex items-center justify-center gap-2 border border-green-500/30">
                    <CheckCircle size={20} /> В БИБЛИОТЕКЕ
                  </button>
                ) : (
                  <button 
                    onClick={() => addToCart(game)}
                    className={`w-full py-4 rounded-xl font-black flex items-center justify-center gap-3 transition-all ${
                      inCart ? 'bg-novaGray/20 text-novaGray' : 'bg-novaBlue hover:bg-blue-400 text-white shadow-lg shadow-novaBlue/20'
                    }`}
                  >
                    <ShoppingCart size={20} /> {inCart ? 'УЖЕ В КОРЗИНЕ' : 'В КОРЗИНУ'}
                  </button>
                )}
                
                {/* Исправленная кнопка Список желаемого (без иконки, с логикой) */}
                <button 
                  onClick={() => toggleWishlist(game)}
                  className={`w-full py-4 rounded-xl font-bold transition-all border border-white/10 ${
                    isWishlisted 
                      ? 'bg-red-500 text-white border-red-500' 
                      : 'bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  {isWishlisted ? 'В ЖЕЛАЕМОМ' : 'В СПИСОК ЖЕЛАЕМОГО'}
                </button>
              </div>

              {/* Доп. инфо */}
              <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-novaGray">Разработчик</span>
                  <span className="text-white font-medium italic">Nova Studio</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-novaGray">Издатель</span>
                  <span className="text-white font-medium italic">NovaGames Inc.</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {game.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-white/5 px-3 py-1 rounded-full text-novaGray hover:text-white transition cursor-default">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};