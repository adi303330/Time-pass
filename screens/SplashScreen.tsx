import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Screen } from '../types';

export const SplashScreen: React.FC = () => {
  const { navigateTo } = useAppContext();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-[#8B7EFF] to-[#5E9FFF] text-white">
      <div className="flex-grow flex flex-col items-center justify-center">
        <div className="text-8xl mb-4 animate-float">💬❤️🧠</div>
        <h1 className="text-4xl font-bold mb-2">VibeCheck AI</h1>
        <p className="text-lg text-white/90 mb-12 max-w-xs">
          Understand every conversation. Reply with confidence.
        </p>
        <button
          onClick={() => navigateTo(Screen.Analyzer)}
          className="w-full max-w-xs h-14 bg-white text-[#8B7EFF] dark:bg-gray-800 dark:text-white text-lg font-bold rounded-2xl shadow-strong transition-transform transform hover:scale-105"
        >
          Get Started
        </button>
      </div>
      <p className="text-xs text-white/80 mt-8 mb-4">
        🔒 Your chats stay private. We never save your messages.
      </p>
    </div>
  );
};