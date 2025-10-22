import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Screen } from '../types';

const NavItem: React.FC<{
  screen: Screen;
  icon: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${
        isActive ? 'text-[#8B7EFF]' : 'text-[#B2BEC3] dark:text-gray-400'
      }`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-xs font-semibold mt-1">{label}</span>
    </button>
  );
};

export const BottomNav: React.FC = () => {
  const { currentScreen, navigateTo } = useAppContext();
  
  const navItems = [
    { screen: Screen.Analyzer, icon: '🏠', label: 'Home' },
    { screen: Screen.Results, icon: '💬', label: 'Results' },
    { screen: Screen.Templates, icon: '📝', label: 'Templates' },
    { screen: Screen.About, icon: 'ℹ️', label: 'About' },
  ];
  
  const handleNavigate = (screen: Screen) => {
    // Prevent navigating to results if no results exist
    if (screen === Screen.Results && ![Screen.Results, Screen.Replies].includes(currentScreen)) {
        return;
    }
    navigateTo(screen);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg z-50">
      <div className="flex justify-around h-16">
        {navItems.map((item) => (
          <NavItem
            key={item.label}
            screen={item.screen}
            icon={item.icon}
            label={item.label}
            isActive={currentScreen === item.screen || (item.screen === Screen.Results && currentScreen === Screen.Replies)}
            onClick={() => handleNavigate(item.screen)}
          />
        ))}
      </div>
    </nav>
  );
};