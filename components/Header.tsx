import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-center space-x-3">
          <SparklesIcon className="w-8 h-8 text-blue-500" />
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
            AI SEOライター <span className="text-blue-500">for note</span>
          </h1>
        </div>
      </div>
    </header>
  );
};