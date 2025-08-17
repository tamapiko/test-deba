import React from 'react';

const SleepingView: React.FC = () => {
  return (
    <div className="bg-gray-800 rounded-2xl shadow-xl p-8 text-center text-white animate-fade-in">
       <div className="relative w-48 h-48 mx-auto mb-6">
         <div className="absolute inset-0 bg-blue-400 rounded-full animate-pulse-slow"></div>
         <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/143.svg" alt="Sleeping Snorlax" className="relative z-10 w-full h-full p-4" />
       </div>
      <h2 className="text-3xl font-bold mb-2 font-display animate-pulse">ぐっすり睡眠中...</h2>
      <p className="text-slate-300 mb-8">
        起きたら、もう一度 Pokémon GO Plus + のボタンを押して、睡眠レポートを確認しましょう。
      </p>
    </div>
  );
};

export default SleepingView;