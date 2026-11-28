# CLAUDE.md

このリポジトリはお客さまへの提案用 **HTMLモック集（ギャラリー）** です。
将来のClaudeセッションもこのファイルを参考に、同じ構成でモックを追加してください。

## このリポジトリの目的

- 要件がまだ曖昧なお客さまに「こういう画面になりますよ」と見せるための**静的HTMLモック**
- DB・API・ビルドツールは**使わない**（純粋 HTML / CSS / JavaScript のみ）
- Vercelで静的ホスティング → 本番URL `https://mocks-psi.vercel.app/`

## ディレクトリ構成（ルール）

```
/
├── index.html                ← ギャラリー（モック一覧）。新モック追加時にカードを1枚足す
├── vercel.json               ← /<mock-name>/ の rewrites を書く
├── README.md
├── CLAUDE.md                 ← このファイル
└── <mock-name>/              ← 1モック1ディレクトリ・自己完結
    ├── index.html            ← ロール選択 or エントリ
    ├── css/style.css         ← そのモック専用（他モックと共有しない）
    ├── js/app.js             ← そのモック専用
    ├── user/                 ← エンドユーザー側の画面群
    └── admin/                ← 管理者・スタッフ側の画面群
```

**各モックは完全に自己完結**させる。共通CSS/JSは作らない。
デザインがお客さまごとに全く違うので、共通化すると破綻する。

## 新しいモックを追加する手順

1. お客さまの情報を調査（WebSearchで会社名・業種・HPの雰囲気を把握）
2. ルート直下に `<mock-name>/` ディレクトリを作成（英小文字・ハイフン区切り）
3. 中身を自己完結で配置:
   - `<mock-name>/index.html`（ロール選択）
   - `<mock-name>/css/style.css`
   - `<mock-name>/js/app.js`
   - `<mock-name>/user/*.html`
   - `<mock-name>/admin/*.html`
4. ルートの `/index.html` の `.grid` 内に `<a class="mock">` カードを1枚追加
5. `/vercel.json` の redirects に1行追加（相対パスを壊さないため、末尾スラッシュ付きURLに寄せる）:
   ```json
   { "source": "/<mock-name>", "destination": "/<mock-name>/", "permanent": false }
   ```
   ※ `rewrites` は使わない。rewritesはブラウザURLを書き換えないので、HTML内の相対パス（`css/...` など）が `/css/...` にズレて 404 になる。`redirects` で末尾 `/` 付きに飛ばしてから、Vercelがディレクトリの `index.html` を自動配信する形にする。

## デザイン方針

- **お客さまのHP・業種の雰囲気に合わせる**（カラー・フォント・余白感）。テンプレ使い回しはしない
- カラー・フォントはお客さまごとに決め打ち（CSS変数で）
- アイコンは自前SVG（Lucide風・線画、`stroke="currentColor"`）を `js/app.js` 内に `ICONS` オブジェクトで持ち、`<span class="icon" data-icon="name"></span>` で呼び出す
- レスポンシブ: 〜768px モバイル（下部タブナビ）、以上はデスクトップ
- ボタンの最小タップ領域 48px、フォントは最低14px

## モック画面の典型構成

ほぼどのモックでも以下の構成に落ち着く（調整は自由）:

**ユーザー側**: ログイン / ホーム / メイン機能フォーム / 完了画面 / 一覧or履歴 / マイページ
**管理者側**: ログイン / ダッシュボード / メイン機能管理 / 顧客・データ一覧 / 詳細 / 設定

ボトムナビは5項目を目安に。

## 動く対話（JavaScriptで実装するもの）

- ログインフォーム送信 → 指定先に遷移（`data-login` + `data-login-to`）
- ボタン遷移（`data-goto="next.html"`）
- 選択肢のハイライト（`data-select-group` + `data-select`）
- フィルタチップの切替（`data-filter-group`）
- 検索フィルタ（`data-search-input` + `data-searchable` + `data-name`）
- モック動作のダイアログ（`data-demo="メッセージ"` → `alert()`）

サーバー通信や実データは**書かない**。alertで十分。

## Gitワークフロー

- 作業ブランチ: セッション起動時に指定される feature ブランチ（例 `claude/<slug>`）
- **作業完了 → push したら、確認なしでそのままPRを自動作成する**（ユーザー指示）
  - base = デフォルトブランチ `claude/event-management-html-mock-G9Z6e`
  - head = 作業ブランチ
  - PR本文にはモックの目的・主機能・テスト項目を含める
  - ハーネス既定の「PRは明示要請がある時のみ」より、このプロジェクトのこのルールを優先
- **PR作成後 → 確認なしでそのまま squash マージする**（ユーザー指示・毎回）
  - これはあくまでモック集なので、都度の承認は不要
  - コンフリクトが出たら base ブランチを取り込んで解消してからマージする
- デフォルトブランチは `claude/event-management-html-mock-G9Z6e`（歴史的経緯、変更しない）
- マージすると Vercel が自動で Production にデプロイ（1〜2分）

## やらないこと

- ビルドツール（Next.js, Vite等）の導入
- 共通CSSやコンポーネントライブラリの作成
- DB接続・API呼び出しの実装（例外：`kanji-test/` のログイン・記録保存だけは、お客さまの判断で `api/kanji.js`（Vercel Function）→ Neon を使う）
- 旧モックの削除（過去の提案として残す）
- お客さま名の英字表記を勝手に省略する（正式名があればそれに従う）

## 参考: 既存モック

| ディレクトリ | 対象 | 特徴 |
|--------------|------|------|
| `citrus/` | Citrus Salon（酵素風呂サロン） | ウッディブラウン+セージグリーン、回数券デジタル管理・LINE教育配信でLTV向上（POS連携は将来課題） |
| `resipairs/` | 不動産会社（中古マンション売買）※画面・ギャラリー・ドキュメントに会社名を出さない | ネイビー+青緑の業務アプリ。1ページ（hashルーティング）構成・localStorage保存。顧客詳細に履歴/紹介物件と反応/希望条件/次の対応、メモ整理はルールベースのサンプル処理 |
| `kanji-test/` | 小学3年生（光村『わかば・あおぞら』200字）・5年生（『銀河』193字）の新出漢字 | クリーム紙+紺+朱の丸つけ風。出題データは `js/app.js` の `RAW`/`RAW2`（5年1学期）・`RAW_T2`/`RAW2_T2`（5年2学期）・`RAW_T3`/`RAW2_T3`（5年3学期、2学期⑤と3学期③の字は区切り未確認のため3学期まとまり3に集約）・`RAW_G3`/`RAW2_G3`（3年、3学期は1字3例文）。id がずれないよう新データは常に末尾に追加。`UNITS` に grade/term を持たせ、ユーザー画面上部のタブで学年・学期を切りかえ（`kanji5.grade` / `kanji5.term`）。先生用画面は5年のみ。英単語フラッシュカード（`user/eigo.html`）は `data/eigo.csv`（お客さま提供のスペリングビー350語。列: 難易度(★の数=レベル), 英単語, 日本語の意味。例文列も可）を読み、レベル別にめくる。画面からCSVを読みこむと端末内（`kanji5.eigoCsv`）で差しかえ。おぼえた単語は `kanji5.eigoKnown`。スペリングビー練習（`user/spell.html`）は音声（speechSynthesis）を聞いて、タイピング（自動判定・文字ごとの差分表示）かノートに書いて自己採点。まちがえた単語は `kanji5.spellWrong`。アイコンは `js/app.js` の `AVATARS`（お客さま提供のイラスト20種を切り出した `img/avatars/<key>.webp`。自前SVGは使わない指示あり。`need`＝必要ポイント）。1問答えるごとに べんきょうポイント（`kanji5.points`）+1 で新しいアイコンが解放、ホームのアイコンをタップして選ぶ。ログインはメールアドレスだけ（認証なし）。`user/login.html` → `user/profiles.html`（家族の名前を複数登録して選ぶ）。保存は `kanji5.acct.*`（email/profiles/current）と子ごとの `kanji5.p.<id>.*`、変更は `/api/kanji`（`api/kanji.js`、Neon の `kanji_families` 表、`DATABASE_URL` 環境変数）へ自動で送り、プロフィール選択画面とホームで取りこむ。{語|よみ}形式。テストは既定10問（毎回ランダム、20/50/ぜんぶも選べる）、手書きは書かずに答えを見られる（紙で書く人向け）。にがて＝最後にまちがえた字（正解で消える）＋★にがて印（`kanji5.marks`、外すまで残る）。読み/漢字えらび/手書きの3形式、localStorageに記録 |
| `type-shindan/` | 書籍の8タイプ診断（64問チェック） | クリーム紙+表紙の赤。1ページ（hashルーティング）構成、ユーザー側のみ。設問と欄割り（A-1〜H-4）は `js/app.js` の `QUESTIONS` に資料どおり転記（D群6問・E群10問は原本どおり）。群合計6点以上がタイプ、無ければ最高点の群を参考表示。途中回答・きろくは localStorage |
| `hiroshima-history/` | 広島旅行・歴史ガイド（お客さま提供PDF 16話をWeb化） | 和紙クリーム+大鳥居の朱+瀬戸内の水色、見出しはメイリオ系ゴシック（明朝・セリフ体は使わない指示）、本文 Zen Maru Gothic。1ページの縦スクロール読みもの（章=8・話=16、本文はPDFどおり）。写真はPDFから抽出した `img/*.webp`（権利未確認の旨を「画像・資料について」に記載）。年表ジャンプ・炉の4ステップ図解・写真ズーム・章読了スタンプ（`hiroshimaGuide.stamps`） |
| `event-management/` | 汎用サンプル | ブルー系、イベント申込・チケット・請求管理 |
