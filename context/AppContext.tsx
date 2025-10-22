import React, { createContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { Screen, AnalysisResult, SmartReply } from '../types';
import * as geminiService from '../services/geminiService';

type Theme = 'light' | 'dark' | 'system';

interface AppContextType {
  currentScreen: Screen;
  navigateTo: (screen: Screen) => void;
  goBack: () => void;
  conversationText: string;
  setConversationText: (text: string) => void;
  analysisResult: AnalysisResult | null;
  smartReplies: SmartReply[];
  unlockedReplies: SmartReply[];
  isLoading: boolean;
  error: string | null;
  performAnalysis: () => Promise<void>;
  generateSmartReplies: () => Promise<void>;
  unlockExtraReplies: () => void;
  clearResults: () => void;
  shouldShowAnalysisAd: boolean;
  markAnalysisAdAsShown: () => void;
  categoriesViewed: Set<string>;
  trackCategoryView: (categoryId: string) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isInstallable: boolean;
  triggerInstall: () => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [screenHistory, setScreenHistory] = useState<Screen[]>([Screen.Splash]);
  const [conversationText, setConversationText] = useState('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [smartReplies, setSmartReplies] = useState<SmartReply[]>([]);
  const [unlockedReplies, setUnlockedReplies] = useState<SmartReply[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shouldShowAnalysisAd, setShouldShowAnalysisAd] = useState(true);
  const [categoriesViewed, setCategoriesViewed] = useState<Set<string>>(new Set());
  const [isInstallable, setIsInstallable] = useState(false);
  const [installPromptEvent, setInstallPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);

  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('theme')) {
        return localStorage.getItem('theme') as Theme;
    }
    return 'system';
  });
  
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setIsInstallable(true);
      setInstallPromptEvent(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const triggerInstall = async () => {
    if (!installPromptEvent) return;
    installPromptEvent.prompt();
    const { outcome } = await installPromptEvent.userChoice;
    if (outcome === 'accepted') {
      setIsInstallable(false);
      setInstallPromptEvent(null);
    }
  };


  useEffect(() => {
    const root = window.document.documentElement;
    const isDark =
      theme === 'dark' ||
      (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    root.classList.toggle('dark', isDark);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
        if (theme === 'system') {
            root.classList.toggle('dark', mediaQuery.matches);
        }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
}, [theme]);


  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const currentScreen = screenHistory[screenHistory.length - 1];

  const navigateTo = useCallback((screen: Screen) => {
    setScreenHistory(prev => [...prev, screen]);
  }, []);

  const goBack = useCallback(() => {
    if (screenHistory.length > 1) {
      setScreenHistory(prev => prev.slice(0, -1));
    }
  }, [screenHistory.length]);
  
  const clearResults = useCallback(() => {
      setAnalysisResult(null);
      setSmartReplies([]);
      setUnlockedReplies([]);
      setConversationText('');
      setError(null);
      setShouldShowAnalysisAd(true); // Reset for the next "session"
  }, []);

  const performAnalysis = useCallback(async () => {
    if (conversationText.length < 100) {
      setError("Please paste a longer conversation (at least 100 characters) for a better analysis.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setSmartReplies([]);
    setUnlockedReplies([]);
    try {
      const result = await geminiService.analyzeConversation(conversationText);
      setAnalysisResult(result);
      navigateTo(Screen.Results);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setIsLoading(false);
    }
  }, [conversationText, navigateTo]);
  
  const generateSmartReplies = useCallback(async () => {
      if (!analysisResult) {
          setError("Analysis must be completed before generating replies.");
          return;
      }
      setIsLoading(true);
      setError(null);
      try {
          const replies = await geminiService.generateReplies(conversationText, analysisResult);
          setSmartReplies(replies.slice(0, 3));
          setUnlockedReplies(replies.slice(3));
          navigateTo(Screen.Replies);
      } catch (e) {
          setError((e as Error).message);
      } finally {
          setIsLoading(false);
      }
  }, [conversationText, analysisResult, navigateTo]);

  const unlockExtraReplies = () => {
    setIsLoading(true);
    // Simulate watching an ad
    setTimeout(() => {
        setSmartReplies(prev => [...prev, ...unlockedReplies]);
        setUnlockedReplies([]);
        setIsLoading(false);
    }, 1500);
  };

  const markAnalysisAdAsShown = () => {
    setShouldShowAnalysisAd(false);
  };

  const trackCategoryView = useCallback((categoryId: string) => {
    if (!categoriesViewed.has(categoryId)) {
        setCategoriesViewed(prev => new Set(prev).add(categoryId));
    }
  }, [categoriesViewed]);


  const value = {
    currentScreen,
    navigateTo,
    goBack,
    conversationText,
    setConversationText,
    analysisResult,
    smartReplies,
    unlockedReplies,
    isLoading,
    error,
    performAnalysis,
    generateSmartReplies,
    unlockExtraReplies,
    clearResults,
    shouldShowAnalysisAd,
    markAnalysisAdAsShown,
    categoriesViewed,
    trackCategoryView,
    theme,
    setTheme,
    isInstallable,
    triggerInstall,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};