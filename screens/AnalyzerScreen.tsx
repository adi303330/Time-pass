import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Screen } from '../types';
import { Layout } from '../components/Layout';
import { Spinner } from '../components/Spinner';
import { Modal } from '../components/Modal';
import { EXAMPLE_CONVERSATION } from '../constants';
import { ThemeSwitcher } from '../components/ThemeSwitcher';

export const AnalyzerScreen: React.FC = () => {
  const { 
    conversationText, 
    setConversationText, 
    performAnalysis, 
    isLoading, 
    error, 
    navigateTo,
    isInstallable,
    triggerInstall 
  } = useAppContext();
  const [isExampleModalOpen, setExampleModalOpen] = useState(false);
  
  const handleAnalyze = () => {
      performAnalysis();
  };
  
  const handleSeeExample = () => {
    setConversationText(EXAMPLE_CONVERSATION);
    setExampleModalOpen(false);
  };

  return (
    <Layout>
      <div className="p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-[#2D3436] dark:text-gray-100">VibeCheck AI</h1>
          <div className="flex items-center space-x-4">
              {isInstallable && (
                <button 
                  onClick={triggerInstall} 
                  className="bg-[#8B7EFF] text-white text-sm font-bold py-2 px-3 rounded-lg flex items-center gap-2"
                  title="Install App"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Install
                </button>
              )}
              <ThemeSwitcher />
              <button onClick={() => navigateTo(Screen.About)} className="text-2xl">
                ℹ️
              </button>
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-[#2D3436] dark:text-gray-100 mt-6 mb-2">Paste Your Conversation</h2>
        <p className="text-sm text-[#636E72] dark:text-gray-400 mb-4">
          Copy any chat from WhatsApp, Instagram, SMS, or anywhere!
        </p>
        
        <div className="relative">
          <textarea
            id="chat_input"
            value={conversationText}
            onChange={(e) => setConversationText(e.target.value)}
            placeholder="Paste your conversation here... Include at least 10-15 messages for best results"
            className="w-full min-h-[200px] bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4 text-base text-[#2D3436] dark:text-gray-100 dark:placeholder-gray-500 focus:border-[#8B7EFF] focus:ring-0 transition-colors resize-vertical"
            disabled={isLoading}
          />
          <div className="text-xs text-right text-[#B2BEC3] dark:text-gray-500 mt-1 pr-1">
            {conversationText.length} / 10000
          </div>
        </div>

        {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
        
        <div className="flex justify-start mt-4 mb-6">
            <button
              onClick={() => setExampleModalOpen(true)}
              className="bg-transparent text-[#8B7EFF] border-2 border-[#8B7EFF] rounded-xl py-2 px-4 text-sm font-semibold transition-colors hover:bg-[#8B7EFF]/10"
            >
              See Example
            </button>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={isLoading || conversationText.length < 100}
          className="w-full h-14 bg-gradient-to-r from-[#8B7EFF] to-[#5E9FFF] text-white text-lg font-bold rounded-2xl shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center"
        >
          {isLoading ? <Spinner /> : '✨ Analyze Vibe'}
        </button>
        
        <p className="text-xs text-[#B2BEC3] dark:text-gray-500 text-center mt-4">
          🔒 100% private analysis. Nothing is saved.
        </p>
      </div>
      <Modal isOpen={isExampleModalOpen} onClose={() => setExampleModalOpen(false)} title="Example Conversation">
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 whitespace-pre-wrap bg-gray-100 dark:bg-gray-700 p-2 rounded-md">{EXAMPLE_CONVERSATION.trim()}</p>
          <button
              onClick={handleSeeExample}
              className="w-full bg-[#8B7EFF] text-white py-2 px-4 rounded-lg font-semibold"
          >
              Use this Example
          </button>
      </Modal>
    </Layout>
  );
};