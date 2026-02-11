# Escudo
進捗管理機能付きのTODOアプリケーションです。UI/UXにこだわり、グラデーションを用いたモダンなデザインと、直感的な進捗可視化（プログレスバー）を実装しています。
## アプリを作ったきっかけ
最近はスケジュール管理やメール返信をAIに丸投げできる時代です。
しかし、AIに頼りすぎることで「自分が何をしたか覚えていない」「思考が浅くなる」というAI依存による生産性低下が課題になっています。
AIがスケジュールを自動生成してくれる時代だからこそ、自分の意思でタスクを書き出し、自分の手で完了をチェックするという思考の主導権を自分に戻すためのツールとして開発しました。


## 機能一覧
タスク管理: タスクの追加、完了チェック、個別の削除機能。  

ステータスフィルタ: 「全体」「未完了」「完了済み」の切り替え表示。  

進捗可視化: 完了率に応じた動的なプログレスバー表示とパーセンテージ計算。  

一括操作: 完了済みタスクのみを一括で削除するクリーンアップ機能。  

レスポンシブデザイン: PC・スマホ両方のブラウザに最適化。
## ページ




## 使用技術

- **Frontend**
  - ![React](https://img.shields.io/badge/React-18-20232a?style=flat-square&logo=react)
  - ![Vite](https://img.shields.io/badge/Vite-5.0-646cff?style=flat-square&logo=vite)
- **Language**
  - ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=flat-square&logo=typescript)
- **Styling**
  - ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3)
  - ![GoogleFonts](https://img.shields.io/badge/Noto%20Sans%20JP-F44336?style=flat-square&logo=googlefonts)
## 実装のこだわり
型安全な開発:TypeScriptを使用し、タスクの型（Task）やフィルタの状態（Filter）を定義することで、バグの少ない開発を意識しました。
計算プロパティの活用:tasks 状態から totalCount や progress を動的に算出することで、常に最新の統計情報が表示されるように設計しています。
ユーザー体験 (UX):transition を用いた滑らかなプログレスバーの動きや、完了したアイテムへの打ち消し線など、視覚的に状態が伝わる工夫を施しました。
## 画面

<p align="center">
  <img width="674" height="810" alt="スクリーンショット 2026-02-11 19 33 03" src="https://github.com/user-attachments/assets/1fb1c95c-dc1d-4bf8-bc8d-c1fbc9236abc" />
  <br>
  <em>直感的な進捗バーを備えたUI</em>
</p>

## 🚀 開発環境の構築

```bash
# リポジトリをクローン
git clone [https://github.com/jn777-ai/typescript-app.git](https://github.com/jn777-ai/typescript-app.git)

# ディレクトリへ移動
cd typescript-app

# パッケージのインストール
npm install

# ローカルサーバーの起動
npm run dev
```

## ディレクトリ構成 (主要部分)

```text
src/
├── App.tsx        # メインロジック・コンポーネント
├── App.css        # アプリケーション固有のスタイル
├── main.tsx       # エントリポイント
└── index.html     # HTMLテンプレート（Google Fonts読み込み等）
