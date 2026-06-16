# LEVEL UP — ワイヤーフレーム引継ぎドキュメント

> 放送のプロが仕掛けるユーザー参加型ゴルフメディア  
> 担当引継ぎ用 · 作成日 2026-05-14

---

## ファイル構成

```
ワークフロー/
├── wireframe.html      # トップページ（インラインCSS）
├── about.html          # LEVEL UPとは
├── information.html    # インフォメーション
├── movie.html          # ムービー
├── event.html          # イベントレポート
├── financie.html       # FiNANCiE
├── ec.html             # ECサイト（参考ページ ※ナビは外部リンク）
├── contact.html        # お問い合わせフォーム
├── member.html         # 会員情報・会員特典
├── terms.html          # 利用規約 ★未作成・要追加
├── page.css            # サブページ共通スタイル
├── main.js             # ハンバーガーメニュー制御
├── handoff.html        # 引継ぎ確認ページ（本番不要）
└── README.md           # 本ドキュメント
```

---

## デザインシステム

### カラー

| 用途 | 変数 / 値 |
|------|-----------|
| ロゴ背景 | `#c5ff4e`（ライムイエロー） |
| ロゴ影 | `#8ed629` |
| プライマリグリーン | `#0d8c3c` |
| ナビ（グラデーション） | `#0d5c28 → #0d8c3c` |
| フッター（グラデーション） | `#0a2e10 → #0d5c28` |
| ページ背景 | `#eef7ee` |
| ボーダー | `#c9efd4` |
| テキスト（本文） | `#1a2e1e` |
| テキスト（サブ） | `#4a5a4e` |

### フォント

- **本文・UI** : Noto Sans JP（Google Fonts）400 / 700 / 900
- **ロゴ・ヒーロー見出し** : Georgia（serif）

### ブレイクポイント

| 名称 | 幅 | 主な変化 |
|------|----|---------|
| デスクトップ | 901px〜 | 2カラムレイアウト、横並びナビ |
| タブレット | ≤ 900px | 1カラム化、ナビ2列グリッド |
| スマートフォン | ≤ 600px | ナビ → ハンバーガーメニュー、フォームスタック表示 |

---

## 本番公開前 TODO

### 全ページ共通

- [ ] `og:url` を本番ドメインの各ページURLに書き換え  
  　例: `https://levelup-golf.jp/`
- [ ] `og:image` / `twitter:image` を実際のOGP画像パスに書き換え  
  　推奨サイズ: **1200 × 630px**
- [ ] `twitter:site` を公式Twitterアカウント（`@xxxx`）に書き換え
- [ ] 各 `<figure><div class="thumb">仮置き</div><figcaption>図 N</figcaption></figure>` を実画像 `<img>` に差し替え（`figure` / `figcaption` はそのまま残してよい）

### ECサイトリンク（全ページのナビ・サイドバー・フッターナビ）

現在の仮URL: `https://example.com/levelup-shop`  
→ BASE / STORES などの実URLに一括置換

```
検索: https://example.com/levelup-shop
置換: https://（実際のECサイトURL）
対象: *.html（9ファイル）
```

### wireframe.html（トップページ）

- [ ] ヒーロー画像を実際のビジュアルに差し替え（現在はCSS背景）
- [ ] 記事サムネイルを実画像に差し替え

### contact.html

**フォームデータの収集方法（いずれかを選択）**

#### 案A : GAS（Google Apps Script）連携
- [ ] Googleスプレッドシートを作成し、GASのWebアプリ（`doPost`）でフォームデータを受信・記録
- [ ] `contact.html` のフォームに `action` or `fetch` でGAS公開URLを指定
- [ ] 送信後にスプレッドシートへ自動記録＋管理者へメール通知を設定
- [ ] バリデーション（必須項目・メール形式）と送信完了メッセージを実装
- 参考: GAS WebアプリのエンドポイントURL例  
  `https://script.google.com/macros/s/（デプロイID）/exec`

#### 案B : Notion データベース連携
- [ ] Notionにお問い合わせ管理データベースを作成（項目: 名前 / メール / 種別 / 内容 / 受信日時）
- [ ] Notion API（Integration Token）を取得し、フォーム送信時に `POST /v1/pages` でページ追加
- [ ] APIキーはサーバーサイド（GAS or バックエンド）経由で呼び出し、フロントに直接露出しないこと
- [ ] 送信完了後の画面遷移またはインラインメッセージ表示を実装
- 参考: Notion API エンドポイント  
  `https://api.notion.com/v1/pages`

#### 共通
- [ ] スパム対策（reCAPTCHA v3 or Honeypot方式）を検討
- [ ] プライバシーポリシー・利用規約への同意チェックボックスを追加

### 利用規約ページ（terms.html）★未作成

- [ ] `terms.html` を `page.css` ベースで新規作成
- [ ] 全ページのフッターナビに利用規約リンクを追加  
  　追加場所: 各 `.footer-nav ul` の末尾
  ```html
  <li><a href="terms.html">利用規約</a></li>
  ```
- [ ] フッター著作権表記の隣にも利用規約リンクを配置することを検討
- [ ] 掲載内容（著作権・免責事項・禁止事項等）は法務確認のうえ記載

### メニューバーへのSNSリンク追加 ★未実装

- [ ] 掲載するSNSアカウントURLを確認・取得  
  　想定プラットフォーム: X（旧Twitter）/ Instagram / YouTube
- [ ] グローバルナビ末尾 or ヘッダー右端にSNSアイコンを追加  
  　実装イメージ（ナビ末尾に追加する場合）:
  ```html
  <li class="nav-sns">
    <a href="https://x.com/levelup_golf" target="_blank" rel="noopener noreferrer" aria-label="X（旧Twitter）">𝕏</a>
    <a href="https://instagram.com/levelup_golf" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
    <a href="https://youtube.com/@levelup_golf" target="_blank" rel="noopener noreferrer" aria-label="YouTube">YT</a>
  </li>
  ```
- [ ] SVGアイコン or Font Awesome 等のアイコンフォント導入を検討
- [ ] スマホ（ハンバーガー展開時）でもSNSリンクが表示されるか確認

---

## ハンバーガーメニューの仕組み

`main.js` が全ページで共通使用。

```js
// ボタンクリック → .global-nav に .open クラストグル
// .open 状態: ul の max-height: 600px でスライド展開
// ナビ外クリック → 自動クローズ
```

**スマホ（≤600px）のみ** ボタンが表示され、それ以外では `display: none`。

---

## ページ別メモ

| ページ | 状態 | 備考 |
|--------|------|------|
| wireframe.html | ✅ デザイン完了 | インラインCSSのため単独動作 |
| about.html | ✅ 構造完了 | コンテンツ（文章・画像）差し替え待ち |
| information.html | ✅ 構造完了 | 記事一覧の動的化を検討 |
| movie.html | ✅ 構造完了 | 動画埋め込み（YouTube等）実装待ち |
| event.html | ✅ 構造完了 | 写真ギャラリー実装を検討 |
| financie.html | ✅ 構造完了 | FiNANCiE ウィジェット埋め込みを検討 |
| ec.html | ⚠️ 参考のみ | ナビは外部ECへ直リンク。このページは使用しない予定 |
| contact.html | ⚠️ フォーム未実装 | フォームサービス連携が必要 |
| member.html | ✅ 構造完了 | 会員情報・特典掲載。コンテンツ・画像差し替え待ち |
| terms.html | ❌ 未作成 | 利用規約ページ。新規作成＋全ページフッターナビにリンク追加が必要 |

---

## 注意事項

- `wireframe.html` はスタイルをインラインで持つため、デザイン変更時は `page.css` と **両方** を更新すること
- `handoff.html` は引継ぎ確認用。本番サーバーへのデプロイは不要
- 画像が入ったら `.thumb` の固定高さ（`min-height: 120px`）は削除してよい
- `terms.html` 追加時は `page.css` をそのまま使用できる。フッターナビへのリンク追加は全9ファイルへの対応が必要
- SNSリンクをナビに追加した場合、ハンバーガー展開時のスタイル（`main.js` / `page.css` の ≤600px ブロック）も確認すること
