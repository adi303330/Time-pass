import React, { ReactNode } from 'react';
import { AdBanner } from './AdBanner';
import { BottomNav } from './BottomNav';

interface LayoutProps {
  children: ReactNode;
  showNav?: boolean;
  showAd?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, showNav = true, showAd = true }) => {
  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-gray-900 text-[#2D3436] dark:text-gray-100 font-sans">
      <main className="max-w-md mx-auto bg-[#F8F9FA] dark:bg-gray-900 pb-28">
          {children}
      </main>
      {showAd && <AdBanner />}
      {showNav && <BottomNav />}
    </div>
  );
};