import React from 'react';
import { useAppContext } from '../hooks/useAppContext';

export const ThemeSwitcher: React.FC = () => {
    const { theme, setTheme } = useAppContext();

    const toggleTheme = () => {
        if (theme === 'system') {
            setTheme('light');
        } else if (theme === 'light') {
            setTheme('dark');
        } else {
            setTheme('system');
        }
    };

    const getIcon = () => {
        if (theme === 'light') return '☀️'; // Sun
        if (theme === 'dark') return '🌙'; // Moon
        return '🖥️'; // Desktop Computer for system
    };
    
    const getNextThemeName = () => {
        if (theme === 'system') return 'Light';
        if (theme === 'light') return 'Dark';
        return 'System';
    }

    return (
        <button 
          onClick={toggleTheme} 
          className="text-2xl" 
          aria-label={`Switch to ${getNextThemeName()} theme`}
          title={`Switch to ${getNextThemeName()} theme`}
        >
            {getIcon()}
        </button>
    );
};