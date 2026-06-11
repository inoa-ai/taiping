# AI Passport Neural Typing

AIパスポート対策向けの日本語タイピング練習ゲームです。

ブラウザだけで動きます。ビルド手順は不要です。

## 遊び方

`index.html` をブラウザで開くか、ローカルサーバーで公開して遊べます。

```powershell
python -m http.server 4173 --bind 0.0.0.0
```

同じネットワーク内の人に遊んでもらう場合は、起動したPCのIPアドレスを使って次のようにアクセスしてもらいます。

```text
http://PCのIPアドレス:4173/
```

## 公開方法

GitHub Pagesなどの静的サイトホスティングに、このフォルダの中身をそのまま公開できます。

GitHub Pagesで公開した場合のURL:

```text
https://inoa-ai.github.io/taiping/
```

必要なファイル:

- `index.html`
- `styles.css`
- `app.js`
- `.nojekyll`

## 機能

- AIパスポート向けのAI基礎、生成AI、リスクと法律、プロンプト問題
- 日本語タイピング問題
- 5問 / 10問チャレンジ
- 10ミス耐久モード
- 10ミス耐久モードは、問題ごとの制限時間つき
- 制限時間は文字数に応じて変化し、時間切れで終了
- 得点、正確率、連続正解、文字/分の表示
- 結果画面でランキング登録を選択
- ランキングは各プレイヤーのブラウザ内に保存
- 10ミス耐久モードのみ、突破問題数を共有ランキングに登録

## 共有ランキングAPI

10ミス耐久モードのランキングはCloudflare WorkersとD1で保存します。

- Worker: `https://taiping-survival-leaderboard.inoa-ai.workers.dev`
- D1 database: `taiping-survival-leaderboard`
