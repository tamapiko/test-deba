import React from 'react';
import { PokemonIcon } from './icons/PokemonIcon';

interface ConnectViewProps {
  onConnect: () => void;
  status: 'disconnected' | 'connecting' | 'connected';
  error: string | null;
}

const ConnectView: React.FC<ConnectViewProps> = ({ onConnect, status, error }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in-up">
      <img src="https://assets.pokemon.com/assets/cms2/img/misc/_tiles/go-plus-plus/go-plus-plus-169.png" alt="Pokemon GO Plus +" className="w-48 mx-auto mb-6" />
      <h2 className="text-2xl font-bold text-slate-800 mb-2 font-display">デバイスに接続</h2>
      <p className="text-slate-600 mb-6">
        Bluetoothデバイスの準備をして、下のボタンを押して接続してください。
      </p>
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded-lg" role="alert">
          <p className="font-bold">エラー</p>
          <p>{error}</p>
        </div>
      )}
      <button
        onClick={onConnect}
        disabled={status === 'connecting'}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-full text-xl shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out font-display disabled:bg-slate-400 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-3"
      >
        {status === 'connecting' && <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>}
        {status === 'connecting' ? '接続中...' : '接続する'}
      </button>
      <p className="text-xs text-slate-500 mt-4">
        ヒント：デバイスが一覧に表示されない場合は、電源が入っており、ペアリングモード（検出可能モード）になっていることを確認してください。
      </p>
    </div>
  );
};

export default ConnectView;