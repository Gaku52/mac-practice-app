'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Shortcut {
  id: number;
  name: string;
  keys: string[];
  description: string;
  category: string;
}

const shortcuts: Shortcut[] = [
  { id: 1, name: 'コピー', keys: ['⌘', 'C'], description: '選択したテキストやファイルをコピー', category: '基本操作' },
  { id: 2, name: '貼り付け', keys: ['⌘', 'V'], description: 'クリップボードの内容を貼り付け', category: '基本操作' },
  { id: 3, name: '切り取り', keys: ['⌘', 'X'], description: '選択したテキストやファイルを切り取り', category: '基本操作' },
  { id: 4, name: '全選択', keys: ['⌘', 'A'], description: 'すべてを選択', category: '基本操作' },
  { id: 5, name: '保存', keys: ['⌘', 'S'], description: '現在のファイルを保存', category: 'ファイル操作' },
  { id: 6, name: '新規作成', keys: ['⌘', 'N'], description: '新しいファイルやウィンドウを作成', category: 'ファイル操作' },
  { id: 7, name: 'ウィンドウを閉じる', keys: ['⌘', 'W'], description: '現在のウィンドウを閉じる', category: 'ウィンドウ操作' },
  { id: 8, name: 'アプリケーションを終了', keys: ['⌘', 'Q'], description: 'アプリケーションを完全に終了', category: 'ウィンドウ操作' },
  { id: 9, name: 'Spotlight検索', keys: ['⌘', 'Space'], description: 'Spotlight検索を開く', category: 'システム' },
  { id: 10, name: 'スクリーンショット', keys: ['⌘', 'Shift', '3'], description: '画面全体のスクリーンショット', category: 'システム' },
  { id: 11, name: '範囲指定スクリーンショット', keys: ['⌘', 'Shift', '4'], description: '選択範囲のスクリーンショット', category: 'システム' },
  { id: 12, name: 'タブを閉じる', keys: ['⌘', 'W'], description: '現在のタブを閉じる', category: 'ブラウザ' },
  { id: 13, name: '新しいタブ', keys: ['⌘', 'T'], description: '新しいタブを開く', category: 'ブラウザ' },
  { id: 14, name: 'タブ切り替え（右）', keys: ['⌃', 'Tab'], description: '次のタブに切り替え', category: 'ブラウザ' },
  { id: 15, name: 'タブ切り替え（左）', keys: ['⌃', 'Shift', 'Tab'], description: '前のタブに切り替え', category: 'ブラウザ' },
];

export default function ShortcutPractice() {
  const [currentShortcut, setCurrentShortcut] = useState<Shortcut>(shortcuts[0]);
  const [pressedKeys, setPressedKeys] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('');

  const keyMap: { [key: string]: string } = {
    'Meta': '⌘',
    'Control': '⌃',
    'Alt': '⌥',
    'Shift': '⇧',
    ' ': 'Space',
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();

      const keys: string[] = [];
      if (e.metaKey) keys.push('⌘');
      if (e.ctrlKey) keys.push('⌃');
      if (e.altKey) keys.push('⌥');
      if (e.shiftKey) keys.push('⇧');

      const key = keyMap[e.key] || e.key.toUpperCase();
      if (!['META', 'CONTROL', 'ALT', 'SHIFT'].includes(e.key.toUpperCase())) {
        keys.push(key);
      }

      setPressedKeys(keys);
      checkAnswer(keys);
    };

    const handleKeyUp = () => {
      setPressedKeys([]);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [currentShortcut]);

  const checkAnswer = (keys: string[]) => {
    if (keys.length === currentShortcut.keys.length &&
        keys.every((key, index) => key === currentShortcut.keys[index])) {
      setFeedback('正解！');
      setScore(score + 1);
      setAttempts(attempts + 1);
      setTimeout(() => {
        nextShortcut();
        setFeedback('');
      }, 1000);
    }
  };

  const nextShortcut = () => {
    const randomIndex = Math.floor(Math.random() * shortcuts.length);
    setCurrentShortcut(shortcuts[randomIndex]);
  };

  const skip = () => {
    setAttempts(attempts + 1);
    nextShortcut();
    setFeedback('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400">
            ← ホームに戻る
          </Link>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mb-6">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                ショートカット練習
              </h1>
              <div className="text-right">
                <div className="text-sm text-gray-600 dark:text-gray-400">スコア</div>
                <div className="text-2xl font-bold text-blue-600">
                  {score} / {attempts}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-xl p-8 mb-6">
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                {currentShortcut.category}
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {currentShortcut.name}
              </h2>
              <p className="text-gray-700 dark:text-gray-200">
                {currentShortcut.description}
              </p>
            </div>

            <div className="mb-6">
              <div className="text-center mb-4">
                <div className="text-lg text-gray-600 dark:text-gray-400 mb-2">
                  正しいキーを押してください
                </div>
                <div className="flex justify-center gap-3">
                  {currentShortcut.keys.map((key, index) => (
                    <div key={index} className="relative">
                      <div className={`
                        px-6 py-4 rounded-lg text-2xl font-bold
                        ${pressedKeys[index] === key
                          ? 'bg-green-500 text-white shadow-lg scale-110'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'}
                        transition-all duration-200
                      `}>
                        {key}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {feedback && (
                <div className={`
                  text-center text-2xl font-bold py-4 rounded-lg
                  ${feedback === '正解！' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                `}>
                  {feedback}
                </div>
              )}
            </div>

            <div className="text-center">
              <button
                onClick={skip}
                className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              >
                スキップ
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              使い方
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>画面に表示されたショートカットキーを実際に押してください</li>
              <li>正しいキーを押すと自動的に次の問題に進みます</li>
              <li>わからない場合は「スキップ」ボタンで次に進めます</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
