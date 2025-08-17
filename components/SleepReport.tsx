
import React from 'react';
import type { SleepReportData } from '../types';

interface SleepReportProps {
  report: SleepReportData;
  onReset: () => void;
}

const SleepReport: React.FC<SleepReportProps> = ({ report, onReset }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in-up">
      <div className="bg-gradient-to-br from-blue-400 to-purple-500 p-6 flex flex-col items-center justify-center">
        <div className="w-40 h-40 bg-white/30 rounded-full flex items-center justify-center p-2 backdrop-blur-sm shadow-lg">
           <img src={report.pokemonImageUrl} alt={report.pokemonName} className="w-full h-full object-contain drop-shadow-lg" />
        </div>
      </div>
      <div className="p-6">
        <h2 className="text-3xl font-bold text-slate-800 text-center mb-3 font-display">{report.title}</h2>
        <p className="text-slate-600 mb-6 text-base leading-relaxed text-justify">{report.description}</p>
        
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mb-8">
          <h3 className="font-bold text-blue-800 mb-1 font-display">睡眠のヒント</h3>
          <p className="text-blue-700">{report.sleepTip}</p>
        </div>
        
        <button
          onClick={onReset}
          className="w-full bg-slate-700 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-full text-lg shadow-md transform hover:scale-105 transition-all duration-300 ease-in-out font-display"
        >
          新しい睡眠を記録する
        </button>
      </div>
    </div>
  );
};

export default SleepReport;
