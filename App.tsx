import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { KeywordInput } from './components/KeywordInput';
import { ArticleDisplay } from './components/ArticleDisplay';
import { Loader } from './components/Loader';
import { Disclaimer } from './components/Disclaimer';
import { type Article, type Source } from './types';
import { generateSeoArticle } from './services/geminiService';

const App: React.FC = () => {
  const [keyword, setKeyword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [article, setArticle] = useState<Article | null>(null);
  const [sources, setSources] = useState<Source[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!keyword.trim()) {
      setError('キーワードを入力してください。');
      return;
    }

    setIsLoading(true);
    setError(null);
    setArticle(null);
    setSources([]);

    try {
      const result = await generateSeoArticle(keyword);
      setArticle(result.article);
      setSources(result.sources);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? `エラーが発生しました: ${e.message}` : '記事の生成中に不明なエラーが発生しました。');
    } finally {
      setIsLoading(false);
    }
  }, [keyword]);

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <p className="text-center text-slate-600 mb-6">
            キーワードを入力して、noteブログ向けの高品質なSEO対策記事を生成します。
          </p>
          <KeywordInput
            keyword={keyword}
            setKeyword={setKeyword}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />

          {error && (
            <div className="mt-6 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
              <p className="font-bold">エラー</p>
              <p>{error}</p>
            </div>
          )}
        </div>

        <div className="max-w-3xl mx-auto mt-8">
          {isLoading && <Loader />}
          {article && !isLoading && (
            <ArticleDisplay article={article} sources={sources} />
          )}
        </div>

        <Disclaimer />
      </main>
    </div>
  );
};

export default App;