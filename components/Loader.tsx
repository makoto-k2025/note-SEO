import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl shadow-lg">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-200 rounded-full"></div>
        <div className="w-16 h-16 border-t-4 border-blue-600 rounded-full animate-spin absolute left-0 top-0"></div>
      </div>
      <p className="mt-6 text-lg font-semibold text-slate-700">記事を生成しています...</p>
      <p className="text-slate-500">AIが分析、執筆、作成を行っています。これには少し時間がかかる場合があります。</p>
    </div>
  );
};