import React from 'react';

export const AdBanner: React.FC = () => {
  return (
    <div className="fixed bottom-16 left-0 right-0 max-w-md mx-auto bg-gray-200 dark:bg-gray-700 h-12 flex items-center justify-center z-40">
      <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold">Ad Banner (320x50)</p>
    </div>
  );
};