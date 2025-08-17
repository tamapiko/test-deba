
import React, { useState, useEffect } from 'react';
import { PokemonIcon } from './icons/PokemonIcon';

const loadingMessages = [
    "睡眠データを解析中...",
    "どのポケモンに会ったかな？",
    "レポートを作成しています...",
    "発見した寝顔を記録中...",
];

const LoadingView: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
        }, 2500);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-xl">
            <div className="animate-spin text-blue-500 mb-6">
                <PokemonIcon className="w-16 h-16" />
            </div>
            <h2 className="text-xl font-bold text-slate-700 font-display">レポートを準備中</h2>
            <p className="text-slate-500 mt-2 text-center h-5 transition-opacity duration-500">
                {loadingMessages[messageIndex]}
            </p>
        </div>
    );
};

export default LoadingView;
