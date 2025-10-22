
import React from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import { SplashScreen } from './screens/SplashScreen';
import { AnalyzerScreen } from './screens/AnalyzerScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { RepliesScreen } from './screens/RepliesScreen';
import { TemplatesScreen } from './screens/TemplatesScreen';
import { AboutScreen } from './screens/AboutScreen';
import { Screen } from './types';
import { useAppContext } from './hooks/useAppContext';


const ScreenRenderer: React.FC = () => {
  const { currentScreen } = useAppContext();

  switch (currentScreen) {
    case Screen.Splash:
      return <SplashScreen />;
    case Screen.Analyzer:
      return <AnalyzerScreen />;
    case Screen.Results:
      return <ResultsScreen />;
    case Screen.Replies:
      return <RepliesScreen />;
    case Screen.Templates:
      return <TemplatesScreen />;
    case Screen.About:
      return <AboutScreen />;
    default:
      return <SplashScreen />;
  }
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <ScreenRenderer />
    </AppProvider>
  );
}

export default App;
