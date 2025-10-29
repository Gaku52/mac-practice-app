'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const sampleTexts = [
  'The quick brown fox jumps over the lazy dog',
  'Programming is the art of telling another human what one wants the computer to do',
  'Practice makes perfect',
  'TypeScript is a strongly typed programming language',
  'Next.js is a React framework for production',
  'Macのショートカットキーを覚えると作業効率が上がります',
  'タイピング速度の向上には継続的な練習が必要です',
  'プログラミングは論理的思考力を養います',
];

export default function TypingPractice() {
  const [targetText, setTargetText] = useState('');
  const [inputText, setInputText] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [isCompleted, setIsCompleted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startNewRound();
  }, []);

  useEffect(() => {
    if (inputText.length > 0 && !startTime) {
      setStartTime(Date.now());
    }

    if (inputText === targetText && targetText.length > 0) {
      const end = Date.now();
      setEndTime(end);
      setIsCompleted(true);

      if (startTime) {
        const timeInMinutes = (end - startTime) / 1000 / 60;
        const words = targetText.split(' ').length;
        const calculatedWpm = Math.round(words / timeInMinutes);
        setWpm(calculatedWpm);
      }
    } else if (inputText.length > 0) {
      calculateAccuracy();
    }
  }, [inputText]);

  const calculateAccuracy = () => {
    let correct = 0;
    const minLength = Math.min(inputText.length, targetText.length);

    for (let i = 0; i < minLength; i++) {
      if (inputText[i] === targetText[i]) {
        correct++;
      }
    }

    const acc = minLength > 0 ? Math.round((correct / minLength) * 100) : 100;
    setAccuracy(acc);
  };

  const startNewRound = () => {
    const randomText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
    setTargetText(randomText);
    setInputText('');
    setStartTime(null);
    setEndTime(null);
    setWpm(0);
    setAccuracy(100);
    setIsCompleted(false);
    inputRef.current?.focus();
  };

  const getCharacterClass = (index: number) => {
    if (index >= inputText.length) {
      return 'text-gray-400 dark:text-gray-500';
    }
    if (inputText[index] === targetText[index]) {
      return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900';
    }
    return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400">
            ← ホームに戻る
          </Link>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              タイピング練習
            </h1>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400">速度</div>
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {wpm} WPM
                </div>
              </div>
              <div className="bg-green-100 dark:bg-green-900 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400">正確性</div>
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                  {accuracy}%
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 mb-6">
              <div className="text-2xl font-mono leading-relaxed tracking-wide">
                {targetText.split('').map((char, index) => (
                  <span
                    key={index}
                    className={`${getCharacterClass(index)} px-1 rounded transition-all`}
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isCompleted}
                className="w-full p-4 text-xl font-mono border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="ここに入力してください..."
              />
            </div>

            {isCompleted && (
              <div className="bg-green-100 dark:bg-green-900 rounded-lg p-6 mb-6">
                <h3 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-2">
                  完了！
                </h3>
                <p className="text-green-700 dark:text-green-300">
                  速度: {wpm} WPM | 正確性: {accuracy}%
                </p>
              </div>
            )}

            <div className="text-center">
              <button
                onClick={startNewRound}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              >
                {isCompleted ? '次の問題' : '新しい問題'}
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              使い方
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>画面に表示されたテキストを正確に入力してください</li>
              <li>入力を始めると自動的にタイマーが開始します</li>
              <li>緑色は正しい文字、赤色は間違った文字を示します</li>
              <li>WPM（Words Per Minute）は1分あたりの単語数を表します</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
