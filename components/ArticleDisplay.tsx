
import React, { useState, useCallback } from 'react';
import { type Article, type Source } from '../types';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { SaveIcon } from './icons/SaveIcon';

interface ArticleDisplayProps {
  article: Article;
  sources: Source[];
  onSave: () => void;
  isSaved: boolean;
}

// Helper to render markdown-like content
const ContentRenderer: React.FC<{ content: string }> = ({ content }) => {
  return (
    <div className="prose prose-slate max-w-none prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h2:mb-4 prose-p:leading-relaxed">
      {content.split('\n').map((paragraph, index) => {
        if (paragraph.startsWith('## ')) {
          return <h2 key={index}>{paragraph.substring(3)}</h2>;
        }
        if (paragraph.trim() === '') {
          return null;
        }
        return <p key={index}>{paragraph}</p>;
      })}
    </div>
  );
};


export const ArticleDisplay: React.FC<ArticleDisplayProps> = ({ article, sources, onSave, isSaved }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  const handleCopy = useCallback(() => {
    const textToCopy = `${article.title}\n\n${article.content}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2000);
    });
  }, [article.title, article.content]);
  
  const handleDownload = useCallback(() => {
    const link = document.createElement('a');
    link.href = `data:image/jpeg;base64,${article.eyecatchImage}`;
    link.download = `${article.title.replace(/ /g, '_')}_eyecatch.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [article.eyecatchImage, article.title]);

  return (
    <div className="bg-white rounded-2xl shadow-lg animate-fade-in-up">
      <div className="p-6 md:p-8">
        <div className="flex justify-end gap-3 mb-4">
          <button
            onClick={onSave}
            disabled={isSaved}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 disabled:bg-green-100 disabled:text-green-700 disabled:cursor-default transition-colors"
          >
            <SaveIcon className="w-4 h-4" />
            {isSaved ? '保存済み' : '記事を保存'}
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <ClipboardIcon className="w-4 h-4" />
            {copyStatus === 'idle' ? 'テキストをコピー' : 'コピーしました！'}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <DownloadIcon className="w-4 h-4" />
            画像をダウンロード
          </button>
        </div>
      
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">{article.title}</h1>
        
        <img
          src={`data:image/jpeg;base64,${article.eyecatchImage}`}
          alt="アイキャッチ画像"
          className="w-full aspect-video object-cover rounded-lg shadow-lg mb-8"
        />

        <ContentRenderer content={article.content} />
      </div>

      {sources.length > 0 && (
        <div className="border-t border-slate-200 p-6 md:p-8 bg-slate-50 rounded-b-2xl">
          <h3 className="text-lg font-semibold text-slate-700 mb-3">参考にしたソース</h3>
          <ul className="space-y-2">
            {sources.map((source, index) => (
              <li key={index} className="flex items-start">
                <span className="text-blue-500 mr-2 mt-1">●</span>
                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm break-all">
                  {source.title || source.uri}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
