# おさかにゃ LP（Square購入導線サイト）

作成: 2026-11-22 [claude] / 引き継ぎ先: Codex・他AI（どのツールでも続行可）

## おさかにゃ釣りゲーム — 起動URL一覧

ゲーム本体はすべて共通です。用途に応じてURLを選んでください。

| 用途 | GitHub Pages（オンライン） | 会場PC（ローカル） | 切替キー |
| --- | --- | --- | --- |
| 通常・縦表示（9:16） | [縦表示で開く](https://native-studio-game.github.io/osakanya/game/?mode=portrait) | [縦表示](http://localhost:8000/game/?mode=portrait) | Shift + 1 |
| 本番サイネージ（右90度回転） | [サイネージで開く](https://native-studio-game.github.io/osakanya/game/?mode=signage) | [サイネージ](http://localhost:8000/game/?mode=signage) | Shift + 2 |
| リール録画用（9:16） | [録画用で開く](https://native-studio-game.github.io/osakanya/game/?mode=record) | [録画用](http://localhost:8000/game/?mode=record) | Shift + 3 |

- **本番はローカル起動を推奨**：リポジトリ最新版を取得し、`start-game.command`（Mac）または `start-game.bat`（Windows）を起動してから上のローカルURLを開く。会場ランキングをサーバーに保存でき、ネット接続も不要。
- **録画用**：パネル釣り案内を非表示にし、ランキングを本番と分離。録画自体はOSの画面録画機能等を利用する。
- **Fキー**：全画面表示の切り替え。モード切り替えはページを再読み込みするため、プレイ終了後に行う。
- 旧URLの `?rotate=right` も引き続き利用可能。OS側で縦回転している場合は通常の縦表示を使う（二重回転を避ける）。
- ゲームの正本は `main/game/index.html` と `main/game/config.js`。用途別のゲームコピーやブランチは作らない。

## 目的

- Square オンラインストア（https://native-studio.square.site/）での購入につなげる、おさかにゃ専用のランディングページ。
- 「キャラクターの可愛さを前面に」「ストーリー＋全10キャラの紹介（アンパンマンのキャラ紹介ページ風）」が本人（ユウキ）の指定。
- 本人の最新の好み: **はっきりしたビビッドな配色・太い丸ゴシック・ワクワクする動き**（青い空/海/砂浜＋コーラルの立体ボタン）。島・波の背景表現も希望。

## 構成

- `index.html` — 単一ファイル（CSS/JS内蔵、フレームワークなし、外部はGoogle Fonts `M PLUS Rounded 1c` のみ）。ビルド不要。
- `assets/` — 軽量化済み画像（title / hero-illustration / package-components / component / playing / cats/*.png）。
- 原本（高解像度PNG・説明資料PDF・おさかにゃのうた.mp3）はローカルの `Desktop/NativeStudio/02_制作データ/02_商品紹介/02_おさかにゃ/`（Driveミラー側）にある。リポジトリには入れない。

セクション順: ヘッダー（固定）→ HERO → STORY → GAME POINTS（3つ＋写真ギャラリー）→ CHARACTERS（10匹グリッド＋タップでモーダル）→ PRODUCT（スペック・価格）→ 下部CTA → モバイル固定購入バー。

## 確認方法

```
cd docs/products/osakanya/lp
python -m http.server 8000
# → http://localhost:8000/ をブラウザで開く
```

画像は相対パス参照なので、`index.html` を直接ダブルクリックしても表示できる。

## 確定している事実（変えない）

- 価格: **¥2,200（税込）**
- 人数 2〜4人 ／ 約15分 ／ 8歳以上 ／ 内容物 カード30枚＋チップシート6枚
- キャッチ: 「目指すは、島いちばんのねこ漁師！」／ 「ねこたちの急成長わらしべ釣りバトル」
- 試遊という言葉は使わない方針（「無料プレイ」等を使う）。

## 未完了・次の一手（優先順）

1. **キャラ10匹の紹介文は仮**（`index.html` 末尾の `CATS` 配列: name/role/catch/desc/style）。本人の公式設定に差し替える。画面にも「※仮です」注記あり。差し替えたら注記を消す。
2. **購入リンクをおさかにゃ商品ページの正確なURLへ**（現状はストアトップ。`https://native-studio.square.site/` を `index.html` 内で全置換）。
3. ストーリー文・3つの魅力・スペックの文言は仮。本人確認の上で調整。説明資料PDF（原本フォルダ `01_説明資料/`）と矛盾がないか照合する。
4. 背景の「島・波」表現の強化（現状: 太陽・雲・泡・波ディバイダー）。島のシルエット等を足す案あり。
5. 公開（GitHub Pages / Cloudflare Pages 等のホスティング）。公開・送信は本人確認後に行う。
6. SNS/ストア向けOGP画像・`<meta property="og:*">` の追加、アクセス計測の検討。

## 作業ルール（Native Studio共通）

- 他AIの未コミット変更を戻さない。自分が触ったファイルだけコミット。`git add -A` 禁止。
- 紹介文・告知文の最終版は発信チャット担当、売上/価格/手数料は財務チャット担当の領分。LPの文言は「案」として扱い、確定は本人。
- コード衛生: 同じセレクタの上書きを積まず既存を直す。`!important` を増やさない（本LPは現在0個）。

## 参考

- デザイン参考にしたビビッド案: 本人がアップロードしたTailwind版（`code_artifact.html`）。配色トークン: skyTop #7CE0FF / seaLight #28C7E8 / seaDeep #0B84B8 / coral #FF6B6B / sunny #FFD43B / cocoa #4A3525。
- キャラ紹介の見せ方の参考: https://www.anpanman.jp/about/friend.html


## 2026-11-22 Codex: 公開とスマホ編集

公開先: https://native-studio-game.github.io/osakanya/
公開用GitHub: https://github.com/native-studio-game/osakanya

### スマホから編集する

1. GitHubへログインして https://github.com/native-studio-game/osakanya/edit/main/content.json を開く。
2. `heroCatch`（見出し）、`purchaseUrl`（購入先）、`characters`（10匹の紹介）の引用符内の文章を直す。括弧・カンマ・引用符は残す。
3. 「Commit changes」で保存。mainへ反映するとGitHub Pagesが自動で更新する。
4. 公開ページを再読み込みして確認。反映まで数分かかる場合がある。

本文やデザイン全体: https://github.com/native-studio-game/osakanya/edit/main/index.html
更新状況: https://github.com/native-studio-game/osakanya/actions

公開用リポジトリをWebの正本とする。スマホで編集した後は、先に公開用リポジトリの最新を取得し、このフォルダへ反映してからPCで変更する。古いローカルファイルで上書きしない。

`content.json` を読み込むためローカル確認はHTTPサーバーを使用する。直接ダブルクリックは非対応になった。
キャラクター文章は仮注記を維持。購入先は今はストアトップ。今回の公開は本人指示による暫定公開で、公式設定への置換は別作業。

## イベント会場で PN-HW432 に映す

1. PN-HW432 の縦置き状態を確認します。正面から見て電源ランプが右になる取り付け方向で、システムメニューの「温度センサー設定」は「縦」です。設置については[シャープのセットアップマニュアル](https://smj.jp.sharp/bs/lcd-display/lineup/pnhw/download_files/sharp-lcd_display_pnhw2series_setup.pdf)を参照してください。
2. MacBook Pro（2015）の内蔵 HDMI 端子と PN-HW432 を HDMI ケーブルで接続し、PN-HW432 で接続した入力を選びます。Mac の「ディスプレイ」設定でミラーリングを解除し、PN-HW432 側を横向きの 1920×1080・60 Hz にして、ブラウザのウィンドウを移します。Windows の場合は `Win + P` の「拡張」を使えます。
3. Python 3 が入っている会場PCで、macOS の `start-game.command` または Windows の `start-game.bat` から起動します。開いたページの URL を `http://localhost:8000/game/?rotate=right` にすると、ゲームが右へ90度回転します。PC のディスプレイ設定で PN-HW432 を縦向きにした場合は `http://localhost:8000/game/` を開きます。回転はどちらか一方で設定します。
4. ブラウザをサイネージ側に表示して `F` を押すと全画面に切り替わります。Chrome の全画面表示メニューも使えます。タイトルがまっすぐ見えて、四隅が切れていない状態でコントローラーと音を確認します。

ローカル起動ではゲーム素材を同梱しており、ネット接続なしで遊べます。ランキングは `game/data/ranking.json` に保存されます。会場設定は `game/config.js` の `words.mode: "all"` です。釣った文字を消費せず、カードに出ていない登録単語も判定します。表示中の言葉だけを使うには `"cards"` に切り替えます。リザルトのパネル釣り案内は `promotePanelFishing: false` で非表示になります。

ランキングは得点ルールとプレイ人数ごとに集計します。現在のルール識別子は `ranking.ruleset` に設定されています。以前の記録も保存ファイルに残ります。

スマホで2人プレイの画面を確認するには、スタート後に画面の左側を指1本で押さえたまま、別の指で右側をタップします。パソコンではプレイ中に `Enter` を押すと2Pが参加し、`←`・`→` で2Pを移動できます。
