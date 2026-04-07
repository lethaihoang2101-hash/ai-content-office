import React from 'react';

interface HeaderProps {
  connected: boolean;
}

export const Header: React.FC<HeaderProps> = ({ connected }) => {
  return (
    <header className="border-b border-dark-600 bg-dark-800 px-6 py-4">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm font-bold">
              AI
            </div>
            <h1 className="text-white text-xl font-semibold tracking-tight">
              AI Content Office
            </h1>
          </div>
          <p className="text-gray-500 text-xs mt-0.5 ml-11">
            3-Agent Workflow for US Content Selling
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-gray-400 text-xs">Product</p>
            <p className="text-gray-300 text-sm font-medium">Billiard Stroke Training Board</p>
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                connected ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'
              }`}
            />
            <span className={`text-xs ${connected ? 'text-emerald-400' : 'text-red-400'}`}>
              {connected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
