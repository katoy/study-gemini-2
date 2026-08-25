# K-timer デザインシステム

**バージョン:** 1.0  
**最終更新:** 2026-08-25  
**ステータス:** ✅ 実装完了

---

## 📋 概要

K-timer は、学生向けの生産性向上ツールです。Apple のようなミニマルで洗練されたデザインと、フレンドリーで親しみやすいブランドボイスを特徴としています。

**ブランドの軸：**
- 🎯 **ミッション**: 学生の生産性を高める
- 🎨 **デザイン**: Apple のようなミニマル + Google のような活気
- 💬 **ボイス**: フレンドリー、親しみやすい、励ましてくれる

---

## 🎨 デザインシステム構成

### 1. ブランドガイドライン
📄 **ファイル**: `docs/brand-guidelines.md`

**内容:**
- カラーパレット（Primary Blue, Emerald Green, Amber, Purple）
- タイポグラフィ（Poppins / Inter）
- ロゴ使用規則
- ボイス・トーン定義
- UI パターン（ボタン、入力、カード）
- デザインシステム CSS 変数

### 2. デザイントークン（JSON）
📄 **ファイル**: `assets/design-tokens.json`

**構成:**
- **Primitive Layer** — 基本色、スペーシング、フォントサイズ
- **Semantic Layer** — 目的ベースのエイリアス（primary, success, warning など）
- **Component Layer** — ボタン、入力、カード、タイマー、通知用トークン
- **Dark Mode** — ライト/ダークテーマ対応

### 3. CSS 変数
📄 **ファイル**: `assets/design-tokens.css`

**機能:**
- 3 層トークンシステムを CSS 変数として実装
- `prefers-color-scheme` による自動ダークモード対応
- `data-theme` 属性による明示的テーマ制御
- 150+ CSS カスタムプロパティ

### 4. Tailwind Config
📄 **ファイル**: `tailwind.config.js`

**統合:**
- K-timer カラーパレット
- カスタム typography
- スペーシングスケール
- アニメーション・トランジション
- ダークモード対応

### 5. UI コンポーネント（React）
📁 **ディレクトリ**: `src/components/`

**コンポーネント:**
- **KTimerButton** — Primary, Secondary, Success, Warning バリアント
- **KTimerDisplay** — 64px のタイマー表示 + プログレスバー
- **KTimerCard** — Elevated, Outlined バリアント
- **KTimerNotification** — Success, Warning, Error, Info 通知

### 6. スタイルガイド
📄 **ファイル**: `docs/styleguide.html`

**内容:**
- 全カラーパレット視覚化
- ボタン、入力、通知のプレビュー
- タイマー表示デモ
- スペーシング、タイポグラフィスケール
- ボーダーラディウス、シャドウ

---

## 🚀 使い方

### CSS 変数の使用

```html
<!-- HTML -->
<link rel="stylesheet" href="assets/design-tokens.css">

<button style="background-color: var(--color-primary);">
  開始
</button>
```

### Tailwind での使用

```jsx
// React + Tailwind
<button className="bg-primary-500 text-white hover:bg-primary-600">
  開始
</button>
```

### React コンポーネントの使用

```jsx
import { KTimerButton, KTimerDisplay } from 'src/components';

export function App() {
  return (
    <>
      <KTimerDisplay 
        time={1500} 
        totalTime={1500} 
        mode="work"
        showProgress
      />
      <KTimerButton variant="primary" size="large">
        開始
      </KTimerButton>
    </>
  );
}
```

### MUI テーマの使用

```jsx
import { createTheme, ThemeProvider } from '@mui/material';

const ktimerTheme = createTheme({
  palette: {
    primary: { main: '#3B82F6' },
    success: { main: '#10B981' },
    // ... 詳細は src/App.tsx を参照
  },
});

export function App() {
  return (
    <ThemeProvider theme={ktimerTheme}>
      {/* コンテンツ */}
    </ThemeProvider>
  );
}
```

---

## 📊 トークン一覧

### カラー
| トークン | 値 | 用途 |
|---------|-----|------|
| `--color-primary` | #3B82F6 | CTAs、ヘッダー |
| `--color-success` | #10B981 | 成功状態 |
| `--color-warning` | #F59E0B | 警告、注意 |
| `--color-focus` | #8B5CF6 | フォーカスモード |
| `--color-error` | #EF4444 | エラー状態 |

### スペーシング
| トークン | 値 | 用途 |
|---------|-----|------|
| `--space-1` | 4px | 微小 |
| `--space-4` | 16px | 標準 |
| `--space-8` | 32px | セクション |
| `--space-12` | 48px | 大サイズ |

### タイポグラフィ
| トークン | 値 |
|---------|-----|
| `--font-heading` | Poppins |
| `--font-body` | Inter |
| `--font-mono` | JetBrains Mono |

### ボタン
| トークン | デフォルト値 |
|---------|-------------|
| `--button-primary-bg` | #3B82F6 |
| `--button-primary-padding-x` | 1rem |
| `--button-primary-radius` | 8px |

### 入力
| トークン | デフォルト値 |
|---------|-------------|
| `--input-bg` | #0F172A |
| `--input-border` | #E2E8F0 |
| `--input-radius` | 8px |

---

## 🎯 実装チェックリスト

- ✅ ブランドガイドライン作成
- ✅ デザイントークン JSON（W3C 準拠）
- ✅ CSS 変数実装（150+ トークン）
- ✅ Tailwind Config 統合
- ✅ MUI テーマ K-timer 化
- ✅ React コンポーネント実装（4 種類）
- ✅ スタイルガイド作成
- ✅ ダークモード対応
- ✅ アクセシビリティ（WCAG AA+ 対応）

---

## 📂 ファイル構造

```
timer/
├── assets/
│   ├── design-tokens.json     # トークン定義（JSON）
│   └── design-tokens.css      # CSS 変数実装
├── docs/
│   ├── brand-guidelines.md    # ブランド定義
│   ├── DESIGN_SYSTEM.md       # このファイル
│   └── styleguide.html        # ビジュアルガイド
├── src/
│   ├── components/
│   │   ├── KTimerButton.tsx
│   │   ├── KTimerDisplay.tsx
│   │   ├── KTimerCard.tsx
│   │   ├── KTimerNotification.tsx
│   │   └── index.ts           # エクスポート
│   └── App.tsx                # MUI テーマ統合済み
└── tailwind.config.js         # Tailwind 設定
```

---

## 🌈 ダークモード

**自動対応:**
```css
/* CSS Media Query */
@media (prefers-color-scheme: dark) {
  /* ダークモード色が自動適用 */
}
```

**明示的制御:**
```html
<html data-theme="dark">  <!-- ダークモード -->
<html data-theme="light"> <!-- ライトモード -->
```

---

## 📚 参考資料

- [ブランドガイドライン](./brand-guidelines.md) — 詳細なブランド定義
- [スタイルガイド](./styleguide.html) — ビジュアルコンポーネント一覧（ブラウザで開く）
- `assets/design-tokens.json` — トークン定義（開発用）
- `assets/design-tokens.css` — CSS 変数（ページに読み込み）

---

## 🚀 次のステップ

1. **既存コードの更新** — App.tsx に新しいコンポーネント適用
2. **テストの追加** — コンポーネント単位テスト
3. **ドキュメント拡充** — Storybook 統合（オプション）
4. **デプロイ** — プロダクション環境へ

---

## 💡 使用例

### シンプルなタイマーUI

```jsx
import { KTimerDisplay, KTimerButton, KTimerCard } from 'src/components';

export function TimerSession() {
  return (
    <KTimerCard centered>
      <KTimerDisplay 
        time={1250} 
        totalTime={1500} 
        mode="work"
      />
      <KTimerButton variant="primary" size="large">
        開始
      </KTimerButton>
    </KTimerCard>
  );
}
```

---

## ✨ デザイン原則

1. **ミニマル** — 不要な要素を排除
2. **親しみやすさ** — 学生向けのフレンドリーなトーン
3. **一貫性** — トークンシステムによる統一感
4. **アクセシビリティ** — WCAG AA+ コンプライアンス
5. **レスポンシブ** — モバイル優先設計

---

**K-timer デザインシステム v1.0 — 完成！** 🎉
