import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Layout } from '../components/Layout';

const Step: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex items-start">
    <div className="text-2xl mr-4">{icon}</div>
    <div>
      <h4 className="font-bold dark:text-gray-100">{title}</h4>
      <p className="text-sm text-[#636E72] dark:text-gray-400">{description}</p>
    </div>
  </div>
);


export const AboutScreen: React.FC = () => {
    const { goBack } = useAppContext();
    return (
        <Layout>
            <div className="p-4">
                <div className="flex items-center mb-6">
                    <button onClick={goBack} className="text-2xl mr-4">‹</button>
                </div>
                
                <div className="text-center">
                    <div className="text-6xl mb-4">💬❤️🧠</div>
                    <h1 className="text-2xl font-bold mb-2 dark:text-gray-100">About VibeCheck AI</h1>
                    <p className="text-base text-[#636E72] dark:text-gray-400 leading-relaxed mb-8">
                        VibeCheck AI helps you understand the emotional tone of your conversations and communicate better. Whether you're texting a crush, resolving a conflict, or writing a professional email, we've got your back.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-subtle mb-4">
                    <h3 className="text-lg font-bold mb-4 dark:text-gray-100">How It Works</h3>
                    <div className="space-y-4">
                        <Step icon="📝" title="Paste your conversation" description="Copy chats from any messaging app" />
                        <Step icon="🧠" title="AI analyzes the emotional tone" description="Our AI detects mood, relationship status, and patterns" />
                        <Step icon="💬" title="Get insights and smart replies" description="Receive actionable advice and perfect response suggestions" />
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-subtle mb-4">
                    <h3 className="text-lg font-bold mb-3 dark:text-gray-100">🔒 Your Privacy Matters</h3>
                    <p className="text-sm text-[#636E72] dark:text-gray-400 leading-relaxed">
                        We process all conversations instantly and never store or share your personal messages. All analysis happens in real-time and data is immediately discarded.
                    </p>
                </div>

                 <p className="text-xs text-[#B2BEC3] dark:text-gray-500 text-center mt-8">
                    Version 1.0.0
                </p>
            </div>
        </Layout>
    )
}