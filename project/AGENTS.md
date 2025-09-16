  # Repository Guidelines                                                                                                                                
  #　必ず日本語で思考や回答を出力すること
                                                                                                                                                         
  ## Project Structure & Module Organization                                                                                                             
  This repository hosts a single-page React experience served from static assets. Entry point `index.html` loads React 18 UMD bundles and mounts the     
  root `div`. Core UI logic and state management live in `app.js`, which defines cards, drawers, and `localStorage` persistence. Presentation rules and  
  theming tokens are centralized in `styles.css`. Add future assets under a dedicated `assets/` directory and import them relative to the project root to
  keep the static deployment simple.                                                                                                                     
                                                                                                                                                         
  ## Build, Test, and Development Commands                                                                                                               
  Launch a local server with `npx serve@latest .` (or alternatively `npx http-server .`) from the repository root; both expose `index.html` at `http://  
  localhost:3000` and allow storage APIs to work. For quick review, opening `index.html` directly in a browser is acceptable, but remember that some     
  browsers block `localStorage` when served via `file://`. No build tooling is configured, so author code that runs in modern browsers without a bundler.                                                                                                                                                         
  ## Coding Style & Naming Conventions                                                                                                                   
  Match the existing two-space indentation and trailing semicolon usage in `app.js`. Prefer `const` and arrow functions for React components and         
  helpers, reserving `let` for reassigned values. Dataset constants such as `SAMPLE_MANGA` stay in uppercase snake case, while components use PascalCase 
  (`ReviewForm`) and internal helpers use camelCase (`avgOf`). Keep JSX-like React.createElement calls compact and grouped logically; comment only when  
  conveying non-obvious behaviour or data contracts.                                                                                                     
                                                                                                                                                         
  ## Testing Guidelines                                                                                                                                  
  There is no automated test harness; rely on fast manual loops. Before opening a pull request, verify search filtering, theme toggling, review          
  submission, and `localStorage` persistence across reloads (`jmo.reviews` and `jmo.theme`). When adjusting styles, smoke-test in both light and dark    
  themes and in evergreen Chrome and Firefox. If you introduce a new utility, add a lightweight inline unit test using console assertions that can be    
  stripped before merging.                                                                                                                               
                                                                                                                                                         
  ## Commit & Pull Request Guidelines                                                                                                                    
  The project lacks stored Git history, so adopt a clear conventional-commit style (`feat: add haikyuu spotlight drawer`). Commit body should outline    
  rationale and any data migrations (e.g., new storage keys). Pull requests must describe UI changes, list manual verification steps, and attach before/ 
  after screenshots for visual tweaks. Link related issues or task IDs, and call out any follow-up work required before release.                         
                                                                                                                                                         
  ## Security & Configuration Tips                                                                                                                       
  Do not embed secrets; all configuration should remain client-side and public. Keep third-party URLs (React CDN, emojis) pinned to trustworthy sources. 
  When adding new storage keys, namespace them with the `jmo.` prefix and provide migration logic to avoid orphaned data.   

## 実装状況（2025-09-16）

- 構成
  - 静的SPA。`index.html` から React 18 UMD を読み込み、`app.js` をマウント。
  - スタイルは `styles.css` に集約。ダーク/ライトテーマとレスポンシブ対応。

- 画面/タブ
  - 紹介・リンク タブ：自己紹介文の編集・保存（`localStorage: jmo.intro`）。おすすめ漫画カードと各作品の Amazon 検索リンクを表示。
  - 人気漫画 タブ：漫画カード一覧、検索（タイトル/作者/タグ）、詳細ドロワー、感想投稿（名前任意・星1–5・本文）、平均評価を表示。

- 状態/保存（localStorage）
  - `jmo.reviews`: 作品IDごとのレビューデータ `{ [mangaId]: Review[] }`
  - `jmo.theme`: テーマ（`dark`/`light`）
  - `jmo.intro`: 自己紹介テキスト

- 主なコンポーネント（`app.js`）
  - `Header`（タブ切替・検索・テーマ切替）
  - `IntroPage`（紹介文編集/保存・おすすめ一覧＋Amazonリンク）
  - `MangaCard`（一覧用カード）/ `Drawer`（詳細表示）
  - `ReviewForm` / `ReviewList` / `Stars`

- データ
  - サンプル作品 `SAMPLE_MANGA`（絵文字・作者・タグ含む）
  - おすすめ作品 `RECOMMENDED`（紹介文と Amazon 検索リンク生成）

- 既知の制約
  - React/ReactDOM は CDN 依存（オフラインでは別途同梱が必要）。
  - すべてクライアント保存のため、ブラウザや端末を跨いだ共有は未対応。

- 今後のTODO候補
  - レビューの編集/削除、通報、並び替え（新着/高評価）。
  - 作品の追加・編集UI、タグ管理、インポート/エクスポート（JSON）。
  - タブのディープリンク（`?tab=intro` など）とURL同期。
  - 画像・カバー管理（`assets/` 配下に追加）。
  - PWA対応（オフライン/アイコン/キャッシュ戦略）。
