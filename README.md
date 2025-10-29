# Mac Practice App

Macのショートカットキーとタイピングスキルを向上させるためのWebアプリケーション

## 機能

### ショートカット練習
- Macの主要なショートカットキーを学習
- リアルタイムでキー入力を検出し、正誤判定
- スコア追跡機能
- カテゴリ別のショートカット（基本操作、ファイル操作、システム、ブラウザなど）

### タイピング練習
- 英語と日本語のテキストでタイピング練習
- リアルタイムの文字単位フィードバック
- WPM（Words Per Minute）測定
- 正確性（Accuracy）測定

## 技術スタック

- **フレームワーク**: Next.js 15 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **データベース**: Supabase（実装予定）
- **デプロイ**: Vercel（予定）

## セットアップ

### 前提条件

- Node.js 18以上
- npm または yarn

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/YOUR_USERNAME/mac-practice-app.git
cd mac-practice-app

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて確認できます。

### 環境変数の設定（将来実装予定）

```bash
# .env.local.exampleをコピー
cp .env.local.example .env.local

# .env.localを編集してSupabaseの情報を追加
```

## プロジェクト構成

```
mac-practice-app/
├── app/
│   ├── page.tsx              # ホームページ
│   ├── shortcut/
│   │   └── page.tsx          # ショートカット練習ページ
│   └── typing/
│       └── page.tsx          # タイピング練習ページ
├── lib/
│   └── supabase.ts           # Supabase設定
├── docs/
│   ├── SPECIFICATION.md      # 仕様書
│   └── MAC_SHORTCUTS.md      # Macショートカット参照ドキュメント
├── public/
└── README.md
```

## ドキュメント

- [仕様書](./docs/SPECIFICATION.md) - 詳細な仕様とロードマップ
- [Macショートカット完全ガイド](./docs/MAC_SHORTCUTS.md) - Mac vs Windows比較表を含む

## 開発コマンド

```bash
# 開発サーバー起動
npm run dev

# プロダクションビルド
npm run build

# プロダクションサーバー起動
npm start

# Lintチェック
npm run lint
```

## 今後の実装予定

### Phase 1（明日実装予定）
- [ ] Supabaseデータベースのセットアップ
- [ ] ユーザー認証機能
- [ ] スコアの永続化
- [ ] 過去の成績表示

### Phase 2（将来的な拡張）
- [ ] ユーザープロフィール機能
- [ ] 進捗グラフ・統計
- [ ] カスタムショートカットセット
- [ ] 難易度レベル設定
- [ ] リーダーボード
- [ ] ソーシャル機能（スコアシェア）

## 貢献

バグ報告や機能提案は、Issuesからお願いします。

## ライセンス

未定

## 作成者

Created with Next.js and TypeScript

---

**最終更新**: 2025-10-29
