import React from 'react';

export const Disclaimer: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto mt-12 p-6 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800">
      <h3 className="text-lg font-bold mb-2">重要事項</h3>
      <ul className="list-disc list-inside space-y-2 text-sm">
        <li>
          <strong>ファクトチェックのお願い：</strong> AIによって生成された情報には、不正確な内容が含まれている可能性があります。公開する前に、すべての事実、データ、主張をご確認ください。
        </li>
        <li>
          <strong>オリジナリティについて：</strong> このツールは、分析に基づいてオリジナルコンテンツを作成するように設計されており、コピーやリライトを目的としたものではありません。ただし、最終的に公開される著作物については、お客様ご自身の責任となります。
        </li>
        <li>
          <strong>SEO効果の非保証：</strong> このツールはSEOに配慮したコンテンツ作成を支援しますが、検索エンジンでの上位表示を保証するものではありません。
        </li>
      </ul>
    </div>
  );
};