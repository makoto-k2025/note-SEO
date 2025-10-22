
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { KeywordInput } from './components/KeywordInput';
import { ArticleDisplay } from './components/ArticleDisplay';
import { Loader } from './components/Loader';
import { Disclaimer } from './components/Disclaimer';
import { SavedArticles } from './components/SavedArticles';
import { type Article, type Source } from './types';
import { generateSeoArticle } from './services/geminiService';

const App: React.FC = () => {
  const [keyword, setKeyword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [article, setArticle] = useState<Article | null>(null);
  const [savedArticles, setSavedArticles] = useState<Article[]>([]);
  const [sources, setSources] = useState<Source[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedItems = localStorage.getItem('savedArticles');
      if (savedItems) {
        setSavedArticles(JSON.parse(savedItems));
      }
    } catch (e) {
      console.error('Failed to parse saved articles from localStorage:', e);
      localStorage.removeItem('savedArticles');
    }
  }, []);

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

  const handleSaveArticle = useCallback(() => {
    if (article && !article.id) {
      const articleToSave = { ...article, id: Date.now().toString() };
      const newSavedArticles = [articleToSave, ...savedArticles];
      setSavedArticles(newSavedArticles);
      setArticle(articleToSave);
      localStorage.setItem('savedArticles', JSON.stringify(newSavedArticles));
    }
  }, [article, savedArticles]);

  const handleLoadArticle = useCallback((articleToLoad: Article) => {
    setArticle(articleToLoad);
    setSources([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDeleteArticle = useCallback((idToDelete: string) => {
    const newSavedArticles = savedArticles.filter(a => a.id !== idToDelete);
    setSavedArticles(newSavedArticles);
    localStorage.setItem('savedArticles', JSON.stringify(newSavedArticles));
    if (article?.id === idToDelete) {
      setArticle(null);
    }
  }, [article, savedArticles]);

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
            <ArticleDisplay
              article={article}
              sources={sources}
              onSave={handleSaveArticle}
              isSaved={!!article.id}
            />
          )}
        </div>

        <SavedArticles
          articles={savedArticles}
          onLoad={handleLoadArticle}
          onDelete={handleDeleteArticle}
        />

        <Disclaimer />
      </main>
    </div>
  );
};

export default App;
