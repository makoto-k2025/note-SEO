
import React from 'react';
import { type Article } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface SavedArticlesProps {
  articles: Article[];
  onLoad: (article: Article) => void;
  onDelete: (id: string) => void;
}

export const SavedArticles: React.FC<SavedArticlesProps> = ({ articles, onLoad, onDelete }) => {
  return (
    <div className="max-w-3xl mx-auto mt-12">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">保存した記事</h2>
      {articles.length === 0 ? (
        <div className="text-center py-10 px-6 bg-white rounded-2xl shadow-lg">
          <p className="text-slate-500">保存された記事はありません。</p>
        </div>
      ) : (
        <div className="space-y-4">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-lg shadow-md p-4 flex items-center gap-4 transition-shadow hover:shadow-lg"
            >
              <img
                src={`data:image/jpeg;base64,${article.eyecatchImage}`}
                alt={article.title}
                className="w-24 h-16 object-cover rounded-md flex-shrink-0"
              />
              <div className="flex-grow min-w-0">
                <h3 className="text-lg font-semibold text-slate-900 truncate">{article.title}</h3>
                <p className="text-sm text-slate-500">
                  保存日時: {new Date(parseInt(article.id!, 10)).toLocaleString('ja-JP')}
                </p>
              </div>
              <div className="flex-shrink-0 flex items-center gap-2">
                <button
                  onClick={() => onLoad(article)}
                  className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 transition-colors"
                  aria-label={`記事「${article.title}」を表示`}
                >
                  表示
                </button>
                <button
                  onClick={() => onDelete(article.id!)}
                  className="p-2 text-slate-500 hover:bg-red-100 hover:text-red-600 rounded-full transition-colors"
                  aria-label={`記事「${article.title}」を削除`}
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
