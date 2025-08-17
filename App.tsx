import React, { useState, useCallback, useEffect } from 'react';
import { generateSleepReport } from './services/geminiService';
import type { SleepReportData } from './types';
import { AppState } from './types';
import { POKEMON_LIST } from './constants';
import { connectToPgp, disconnectFromPgp } from './services/bluetoothService';

import ConnectView from './components/ConnectView';
import SleepCard from './components/SleepCard';
import SleepingView from './components/SleepingView';
import SleepReport from './components/SleepReport';
import LoadingView from './components/LoadingView';
import { PokemonIcon } from './components/icons/PokemonIcon';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.DISCONNECTED);
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [sleepReport, setSleepReport] = useState<SleepReportData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStartSleep = useCallback(() => {
    console.log("Starting sleep...");
    setStartTime(new Date());
    setAppState(AppState.SLEEPING);
    setError(null);
  }, []);

  const handleWakeUp = useCallback(async () => {
    if (!startTime) return;
    console.log("Waking up...");
    setAppState(AppState.LOADING);
    const endTime = new Date();
    const durationMs = endTime.getTime() - startTime.getTime();
    
    const hours = Math.floor(durationMs / 3600000);
    const minutes = Math.floor((durationMs % 3600000) / 60000);
    const sleepDuration = `${hours}時間 ${minutes}分`;

    try {
      const randomPokemon = POKEMON_LIST[Math.floor(Math.random() * POKEMON_LIST.length)];
      const report = await generateSleepReport(randomPokemon.name, sleepDuration);
      
      const officialArtUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${randomPokemon.id}.png`;

      setSleepReport({ ...report, pokemonImageUrl: officialArtUrl, pokemonName: randomPokemon.name });
      setAppState(AppState.REPORT);
    } catch (err) {
      console.error(err);
      setError('睡眠レポートの生成に失敗しました。もう一度お試しください。');
      setAppState(AppState.IDLE); // Or DISCONNECTED if connection is lost
    }
  }, [startTime]);

  const handleDeviceButtonPress = useCallback(() => {
    setAppState(currentState => {
      if (currentState === AppState.IDLE) {
        handleStartSleep();
        return AppState.SLEEPING;
      }
      if (currentState === AppState.SLEEPING) {
        handleWakeUp();
        return AppState.LOADING;
      }
      return currentState;
    });
  }, [handleStartSleep, handleWakeUp]);

  const handleConnect = useCallback(async () => {
    setConnectionStatus('connecting');
    setAppState(AppState.CONNECTING);
    setError(null);
    try {
      await connectToPgp({
        onConnected: () => {
          setConnectionStatus('connected');
          setAppState(AppState.IDLE);
        },
        onDisconnected: () => {
          setConnectionStatus('disconnected');
          setAppState(AppState.DISCONNECTED);
          setError("デバイスとの接続が切れました。");
        },
        onButtonPressed: handleDeviceButtonPress,
      });
    } catch (err) {
      setConnectionStatus('disconnected');
      setAppState(AppState.DISCONNECTED);
      setError('デバイスへの接続に失敗しました。デバイスの電源が入っているか、ペアリングモードになっているか確認してください。');
    }
  }, [handleDeviceButtonPress]);

  const handleReset = useCallback(() => {
    disconnectFromPgp();
    setAppState(AppState.DISCONNECTED);
    setConnectionStatus('disconnected');
    setSleepReport(null);
    setStartTime(null);
    setError(null);
  }, []);

  useEffect(() => {
    // Cleanup on component unmount
    return () => {
      disconnectFromPgp();
    };
  }, []);


  const renderContent = () => {
    switch (appState) {
      case AppState.DISCONNECTED:
      case AppState.CONNECTING:
        return <ConnectView onConnect={handleConnect} status={connectionStatus} error={error} />;
      case AppState.IDLE:
        return <SleepCard />;
      case AppState.SLEEPING:
        return <SleepingView />;
      case AppState.LOADING:
        return <LoadingView />;
      case AppState.REPORT:
        return sleepReport && <SleepReport report={sleepReport} onReset={handleReset} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen flex flex-col items-center justify-center p-4 text-slate-800">
       <header className="absolute top-0 left-0 right-0 p-4 flex justify-center items-center">
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-md">
          <PokemonIcon className="h-8 w-8" />
          <h1 className="text-2xl text-slate-700 font-display">Pokémon Sleep Companion</h1>
        </div>
      </header>
      <main className="w-full max-w-md transition-all duration-500 ease-in-out">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;