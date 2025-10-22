import React, { useEffect, useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Layout } from '../components/Layout';
import { Spinner } from '../components/Spinner';
import { Screen } from '../types';
import { Modal } from '../components/Modal';

const moodColorMapping: { [key: string]: string } = {
    positive: 'bg-green-400', friendly: 'bg-green-400',
    romantic: 'bg-pink-400', flirty: 'bg-pink-400',
    negative: 'bg-red-400', angry: 'bg-red-400', sad: 'bg-red-400',
    neutral: 'bg-yellow-400', anxious: 'bg-yellow-400',
    professional: 'bg-blue-400',
    default: 'bg-gray-400',
};

const getRelationshipVisuals = (score: number, type: string) => {
    let color = 'text-gray-500';
    let gradient = 'from-gray-400 to-gray-600';
    let emoji = '😐';
    if (['Romantic Interest', 'Close Friend'].includes(type)) {
        if (score > 75) { color = 'text-[#FF6B9D]'; gradient = 'from-[#FF6B9D] to-[#FF87AB]'; emoji = '😍'; }
        else if (score > 50) { color = 'text-[#00D9A3]'; gradient = 'from-[#00D9A3] to-[#00E5B5]'; emoji = '😊'; }
        else { color = 'text-[#FFB84D]'; gradient = 'from-[#FFB84D] to-[#FFC76F]'; emoji = '🤔'; }
    } else if (type === 'Conflict') {
        color = 'text-red-500'; gradient = 'from-red-500 to-red-700'; emoji = '😠';
    }
    return { color, gradient, emoji };
};

export const ResultsScreen: React.FC = () => {
    const { analysisResult, isLoading, error, navigateTo, generateSmartReplies, clearResults, shouldShowAnalysisAd, markAnalysisAdAsShown } = useAppContext();
    const [isAdModalOpen, setAdModalOpen] = useState(false);


    useEffect(() => {
        if (!isLoading && !analysisResult) {
            navigateTo(Screen.Analyzer);
        } else if (analysisResult && shouldShowAnalysisAd) {
            const timer = setTimeout(() => {
                setAdModalOpen(true);
                markAnalysisAdAsShown(); 
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [isLoading, analysisResult, navigateTo, shouldShowAnalysisAd, markAnalysisAdAsShown]);
    
    const closeAdModal = () => {
        setAdModalOpen(false);
    };

    if (isLoading) return <Layout><div className="flex items-center justify-center h-screen"><Spinner text="Analyzing..." /></div></Layout>;
    if (error) return <Layout><div className="p-4 text-center text-red-500">{error}<button onClick={() => navigateTo(Screen.Analyzer)} className="mt-4 text-blue-500">Try again</button></div></Layout>;
    if (!analysisResult) return <Layout><div className="p-4 text-center">No analysis result found.</div></Layout>;

    const { relationshipScore, relationshipType, detectedEmotions, observations, actionableAdvice } = analysisResult;
    const { color, gradient, emoji } = getRelationshipVisuals(relationshipScore, relationshipType);

    return (
        <Layout>
            <Modal isOpen={isAdModalOpen} onClose={closeAdModal} title="Advertisement">
                <div className="text-center p-4">
                    <p className="font-semibold text-lg mb-2 dark:text-gray-100">Enjoying VibeCheck AI?</p>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">This ad supports our developers!</p>
                    <div className="bg-gray-200 dark:bg-gray-700 h-40 flex items-center justify-center rounded-lg">
                        <p className="text-gray-500 dark:text-gray-400">Interstitial Ad</p>
                    </div>
                    <button onClick={closeAdModal} className="mt-4 w-full bg-[#8B7EFF] text-white py-2 px-4 rounded-lg font-semibold">
                        Continue
                    </button>
                </div>
            </Modal>
            <div className="p-4">
                <div className="flex items-center mb-6">
                    <button onClick={() => { clearResults(); navigateTo(Screen.Analyzer); }} className="text-2xl mr-4">‹</button>
                    <h1 className="text-2xl font-bold text-center flex-grow dark:text-gray-100">Your Conversation Vibe</h1>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-medium text-center mb-4">
                    <div className="text-7xl mb-4 animate-bounce-in">{emoji}</div>
                    <div className={`text-6xl font-bold ${color}`}>{relationshipScore}%</div>
                    <div className="text-xl font-semibold text-[#2D3436] dark:text-gray-100 mt-2 mb-4">{relationshipType}</div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
                            style={{ width: `${relationshipScore}%`, transition: 'width 1s ease-out' }}
                        />
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-subtle mb-4">
                    <h3 className="text-lg font-bold mb-3 dark:text-gray-100">Conversation Details</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {detectedEmotions.map((mood, i) => (
                            <span key={i} className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${moodColorMapping[mood.toLowerCase()] || moodColorMapping.default}`}>
                                {mood}
                            </span>
                        ))}
                    </div>
                    <ul className="space-y-2">
                        {observations.map((obs, i) => (
                            <li key={i} className="flex items-start text-sm text-[#636E72] dark:text-gray-400">
                                <span className="mr-2 mt-1">✨</span>
                                <span>{obs}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                
                <div className="bg-blue-50 dark:bg-gray-800/50 border-l-4 border-blue-400 rounded-r-lg p-4 mb-6">
                    <h3 className="text-base font-bold text-blue-800 dark:text-blue-300 mb-2">💡 What This Means</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-400 leading-relaxed">{actionableAdvice}</p>
                </div>
                
                <div className="space-y-3">
                    <button onClick={() => generateSmartReplies()} className="w-full h-12 bg-gradient-to-r from-[#8B7EFF] to-[#5E9FFF] text-white font-bold rounded-xl shadow-lg transition-transform transform hover:scale-105">
                        Get Smart Replies
                    </button>
                    <button onClick={() => navigateTo(Screen.Templates)} className="w-full h-12 bg-transparent text-[#8B7EFF] border-2 border-[#8B7EFF] font-semibold rounded-xl transition-colors hover:bg-[#8B7EFF]/10">
                        View Templates
                    </button>
                </div>
            </div>
        </Layout>
    );
};