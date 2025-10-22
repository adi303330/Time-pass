import React, { useState, useEffect } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Layout } from '../components/Layout';
import { Spinner } from '../components/Spinner';
import { Screen } from '../types';

const styleColorMapping: { [key: string]: { border: string; text: string } } = {
    flirty: { border: 'border-pink-400', text: 'text-pink-500' },
    friendly: { border: 'border-green-400', text: 'text-green-500' },
    apologetic: { border: 'border-yellow-400', text: 'text-yellow-500' },
    professional: { border: 'border-blue-400', text: 'text-blue-500' },
    empathetic: { border: 'border-purple-400', text: 'text-purple-500' },
    humorous: { border: 'border-orange-400', text: 'text-orange-500' },
    supportive: { border: 'border-teal-400', text: 'text-teal-500' },
    default: { border: 'border-gray-400', text: 'text-gray-500' },
};

export const RepliesScreen: React.FC = () => {
  const { smartReplies, unlockedReplies, isLoading, error, navigateTo, goBack, analysisResult, unlockExtraReplies } = useAppContext();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isLoading && !analysisResult) {
      navigateTo(Screen.Analyzer);
    }
  }, [isLoading, analysisResult, navigateTo]);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (isLoading && smartReplies.length === 0) return <Layout><div className="flex items-center justify-center h-screen"><Spinner text="Generating replies..." /></div></Layout>;
  if (error) return <Layout><div className="p-4 text-center text-red-500">{error}<button onClick={goBack} className="mt-4 text-blue-500">Back</button></div></Layout>;

  return (
    <Layout>
      <div className="p-4">
        <div className="flex items-center mb-2">
          <button onClick={goBack} className="text-2xl mr-4">‹</button>
          <h1 className="text-2xl font-bold dark:text-gray-100">Smart Replies</h1>
        </div>
        <p className="text-sm text-[#636E72] dark:text-gray-400 mb-6 ml-10">Based on your conversation's vibe.</p>

        <div className="space-y-4">
          {smartReplies.map((reply, index) => {
            const colors = styleColorMapping[reply.style.toLowerCase()] || styleColorMapping.default;
            return (
              <div key={index} className={`bg-white dark:bg-gray-800 rounded-xl p-4 shadow-subtle border-l-4 ${colors.border} relative`}>
                <div className="flex justify-between items-start">
                  <div>
                    <div className={`text-xs font-bold uppercase ${colors.text} mb-2`}>{reply.style}</div>
                    <p className="text-[#2D3436] dark:text-gray-100 pr-12">{reply.emoji} {reply.text}</p>
                  </div>
                  <button onClick={() => handleCopy(reply.text, index)} className="absolute top-4 right-4 bg-gray-100 dark:bg-gray-700 p-2 rounded-lg text-lg">
                    {copiedIndex === index ? '✅' : '📋'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        
        {unlockedReplies.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-subtle text-center my-6 border-2 border-dashed border-[#8B7EFF]">
            <h3 className="text-base font-bold text-[#2D3436] dark:text-gray-100 mb-3">🔒 Unlock {unlockedReplies.length} More Perfect Replies</h3>
            <button 
                onClick={unlockExtraReplies}
                disabled={isLoading}
                className="bg-gradient-to-r from-[#8B7EFF] to-[#5E9FFF] text-white py-2 px-8 rounded-xl font-semibold disabled:opacity-50 flex items-center justify-center min-h-[36px] w-32 mx-auto"
            >
                {isLoading ? <Spinner /> : 'Watch Ad'}
            </button>
          </div>
        )}
        
        <div className="flex gap-3 mt-6">
             <button onClick={() => navigateTo(Screen.Analyzer)} className="flex-1 h-12 bg-transparent text-[#8B7EFF] border-2 border-[#8B7EFF] font-semibold rounded-xl">
                Analyze Another
            </button>
             <button onClick={() => navigateTo(Screen.Templates)} className="flex-1 h-12 bg-transparent text-[#8B7EFF] border-2 border-[#8B7EFF] font-semibold rounded-xl">
                Browse Templates
            </button>
        </div>
      </div>
    </Layout>
  );
};