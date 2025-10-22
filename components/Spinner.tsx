import React from 'react';

export const Spinner: React.FC<{ text?: string }> = ({ text }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-2">
      <div className="w-8 h-8 border-4 border-t-transparent border-[#8B7EFF] rounded-full animate-spin"></div>
      {text && <p className="text-[#636E72] dark:text-gray-300 font-semibold">{text}</p>}
    </div>
  );
};