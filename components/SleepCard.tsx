import React from 'react';

const SleepCard: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in-up">
      <img src="https://assets.pokemon.com/assets/cms2/img/misc/_tiles/go-plus-plus/go-plus-plus-169.png" alt="Pokemon GO Plus +" className="w-48 mx-auto mb-6" />
      <h2 className="text-2xl font-bold text-slate-800 mb-2 font-display">接続完了！</h2>
      <p className="text-slate-600 mb-6">
        Pokémon GO Plus + が接続されました。
        <br />
        中央のボタンを押して、睡眠の記録を開始してください。
      </p>
    </div>
  );
};

export default SleepCard;