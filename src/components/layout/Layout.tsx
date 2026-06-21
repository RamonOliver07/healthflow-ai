import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useApp } from '../../context/AppContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { darkMode } = useApp();

  return (
    <div className={`min-h-screen overflow-hidden ${
      darkMode
        ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950'
        : 'bg-gradient-to-br from-slate-50 via-white to-slate-100'
    }`}>
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl animate-pulse ${
          darkMode
            ? 'bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-indigo-500/10'
            : 'bg-gradient-to-br from-cyan-200/20 via-blue-200/10 to-indigo-200/20'
        }`} style={{ animationDuration: '4s' }} />
        <div className={`absolute top-1/3 -left-40 w-80 h-80 rounded-full blur-3xl animate-pulse ${
          darkMode
            ? 'bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-pink-500/10'
            : 'bg-gradient-to-br from-indigo-200/20 via-purple-200/10 to-pink-200/20'
        }`} style={{ animationDuration: '5s', animationDelay: '1s' }} />
        <div className={`absolute bottom-0 right-1/4 w-72 h-72 rounded-full blur-3xl animate-pulse ${
          darkMode
            ? 'bg-gradient-to-br from-teal-500/10 via-cyan-500/5 to-blue-500/10'
            : 'bg-gradient-to-br from-teal-200/20 via-cyan-200/10 to-blue-200/20'
        }`} style={{ animationDuration: '6s', animationDelay: '2s' }} />

        {/* Grid pattern */}
        <div className={`absolute inset-0 ${
          darkMode ? 'opacity-10' : 'opacity-30'
        }`}>
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path
                  d="M 60 0 L 0 0 0 60"
                  fill="none"
                  stroke={darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)'}
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Main container */}
      <div className="relative flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto overflow-x-hidden">
            <div className="p-4 lg:p-6 xl:p-8 max-w-[1600px] mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
