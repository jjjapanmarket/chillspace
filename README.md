<div align="center">

<!-- Hero: gradient wave banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:1a1428,50:5b21b6,100:0c4a6e&height=240&section=header&text=Chill%20Space&fontSize=52&fontColor=f5f3ff&animation=twinkling&fontAlignY=38&desc=Browser-side%20calm%20for%20busy%20days&descAlignY=58&descSize=16&descColor=c4b5fd" alt="Chill Space — header" width="100%" />

<br />

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=0d1117)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

<br />

<!-- Animated tagline -->
<img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=22&pause=1200&color=A78BFA&center=true&vCenter=true&multiline=true&width=720&height=100&lines=%E3%83%96%E3%83%A9%E3%82%A6%E3%82%B6%E3%81%AE%E4%B8%AD%E3%81%A7%E3%80%81%E5%B0%91%E3%81%97%E3%81%A0%E3%81%91%E9%9D%99%E3%81%8B%E3%81%AB%E3%81%AA%E3%82%8B%E7%A9%BA%E9%96%93%E3%80%82;Box%20breathing+%C2%B7+Focus+timer+%C2%B7+Words;Built+with+App+Router+%E2%80%94+ready+to+ship" alt="Tagline animation" />

<br />

**落ち着いたグラデーションとガラス UI。呼吸リズム・集中タイマー・短い一行で、画面の上で小さな休憩を。**

[機能](#-ハイライト) · [技術構成](#-技術スタック) · [構成図](#-アーキテクチャ) · [ディレクトリ](#-プロジェクト構成) · [起動](#-クイックスタート)

<br />

<img src="https://capsule-render.vercel.app/api?type=soft&color=gradient&customColorList=12,18,24&height=40&section=footer" alt="" width="100%" />

</div>

---

## プロフィール

| | |
| :--- | :--- |
| **名前** | **Chill Space** — ブラウザ上のミニマルな「休憩所」 |
| **コンセプト** | 通知も課金もいらない。開いた瞬間から、視界のノイズを一段下げる。 |
| **こんな人向け** | 仕事の合間に深呼吸したい · ポモドーロ前に視覚で整えたい · 短い言葉で気持ちを整えたい |
| **スタック** | Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 |

---

## ビジュアル

<div align="center">

<!-- Profile-style card strip: replace with your own screenshots when ready -->
<img src="https://capsule-render.vercel.app/api?type=rounded&color=gradient&customColorList=14,18,22&height=160&section=header&text=UI%20Preview&fontSize=28&fontColor=f5f3ff&fontAlignY=55&desc=Replace%20with%20repo%20screenshots%20%E2%86%92%20docs%2Fassets%2F&descSize=14&descAlignY=75&descColor=94a3b8" alt="UI preview placeholder" width="92%" />

<br />

<sub>本番用キャプチャは <code>docs/assets/</code> に置き、上のプレースホルダを差し替えると「プロダクトページ」感がさらに上がります。</sub>

</div>

---

## ハイライト

- **ホーム / ハブ** — 中央のガラスカードから各モードへ。下部ドックで常時ナビ。
- **呼吸（箱呼吸 4–2–4–2）** — フェーズに同期したオーブ。一時停止付き。
- **フォーカス** — 5 / 15 / 25 分プリセット、リング表示、スタート・リセット。
- **ことば** — 日付ベースの一行＋リスト。落ち着いたタイポと余白。
- **体験** — ルート遷移時の入場アニメ、`prefers-reduced-motion` 配慮。

---

## 技術スタック

| レイヤー | 採用 |
| :--- | :--- |
| **フレームワーク** | [Next.js 15](https://nextjs.org/)（App Router · Turbopack dev） |
| **UI** | [React 19](https://react.dev/) |
| **言語** | [TypeScript 5](https://www.typescriptlang.org/) |
| **スタイリング** | [Tailwind CSS v4](https://tailwindcss.com/)（`@import "tailwindcss"` · `@theme`） |
| **フォント** | [Outfit](https://fonts.google.com/specimen/Outfit) / [DM Sans](https://fonts.google.com/specimen/DM+Sans)（`next/font/google`） |
| **品質** | ESLint · `eslint-config-next` |

---

## アーキテクチャ

```mermaid
flowchart TB
  subgraph client["Browser"]
    Pages["app/page.tsx · breathe · focus · words"]
    Template["template.tsx — page enter animation"]
    Shell["AppShell + AppBottomNav"]
  end

  subgraph ui["Components"]
    Orb["BreathingOrb"]
    Timer["FocusTimer"]
    Quote["ChillQuote"]
    Hub["HubNavCard"]
  end

  subgraph style["Style"]
    Global["globals.css — theme · glass · keyframes"]
  end

  Pages --> Shell
  Shell --> Template
  Pages --> ui
  ui --> Global
```

---

## プロジェクト構成

```
chill-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # ルートレイアウト · メタデータ · フォント
│   │   ├── template.tsx        # ページ遷移時のアニメーションラッパー
│   │   ├── globals.css         # Tailwind v4 · テーマ変数 · アニメーション
│   │   ├── page.tsx            # ホーム（ハブ）
│   │   ├── breathe/page.tsx    # 箱呼吸
│   │   ├── focus/page.tsx      # フォーカスタイマー
│   │   └── words/page.tsx      # ことば
│   └── components/
│       ├── AppShell.tsx        # 下部ナビ用の余白ラッパー
│       ├── AppBottomNav.tsx    # 固定ドックナビ（pathname で active）
│       ├── HubNavCard.tsx      # ハブ用ガラスカードリンク
│       ├── BreathingOrb.tsx    # 呼吸オーブ（クライアント）
│       ├── FocusTimer.tsx      # タイマー（クライアント）
│       └── ChillQuote.tsx      # 今日の一行（クライアント）
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

---

## クイックスタート

```bash
git clone https://github.com/jjjapanmarket/chillspace.git
cd chillspace
npm install
npm run dev
```

ブラウザで **http://localhost:3000**（ポートが埋まっている場合はターミナル表示の URL）。

### スクリプト

| コマンド | 説明 |
| :--- | :--- |
| `npm run dev` | 開発サーバー（Turbopack） |
| `npm run build` | 本番ビルド |
| `npm run start` | 本番サーバー |
| `npm run lint` | ESLint |

---

## デプロイのヒント

- [Vercel](https://vercel.com/) に GitHub 連携すると、Next.js 向けにほぼそのまま運用できます。
- 環境変数は現状未使用。将来 API を足す場合は Vercel の Environment に追加。

---

## ライセンス

Private / 未設定の場合はリポジトリの **Settings → General** でライセンスを明記すると安心です。

---

<div align="center">

<br />

**Made for calm moments.**

<sub>No analytics · No noise · Just chill.</sub>

</div>
