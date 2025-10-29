import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Mac Practice App
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Macショートカットとタイピングの練習アプリ
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Link href="/shortcut">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="text-5xl mb-4">⌨️</div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                ショートカット練習
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Macの便利なショートカットキーを練習して、作業効率をアップしましょう
              </p>
            </div>
          </Link>

          <Link href="/typing">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
              <div className="text-5xl mb-4">⌨️</div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                タイピング練習
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                タイピングスピードと正確性を向上させる練習ができます
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
