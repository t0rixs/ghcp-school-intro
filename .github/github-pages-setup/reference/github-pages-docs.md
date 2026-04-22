# GitHub Pages Docs

このドキュメントは、`main` ブランチの root から静的サイトを公開するケース向けの補助資料です。

## 対象ケース

- `index.html` がリポジトリ直下にある
- ビルド工程が不要
- HTML / CSS / JavaScript をそのまま公開する

## 基本手順

1. リポジトリの root に `index.html` を置く
2. GitHub で `Settings` を開く
3. `Pages` を開く
4. `Source` を `Deploy from a branch` にする
5. `Branch` は `main`、フォルダは `/ (root)` を選ぶ
6. 保存後、表示された URL で公開状態を確認する

## このリポジトリで意識する点

- トップページは root の `index.html`
- 下層ページは `pages/` 配下
- root ページでは `styles.css` と `script.js` をそのまま参照する
- 下層ページでは `../styles.css` と `../script.js` を参照する

## よくある失敗

### 1. 404 になる

原因候補:
- `index.html` がない
- Pages の公開元が違う
- 保存後の反映待ち

### 2. CSS が当たらない

原因候補:
- root と下層ページで相対パスを書き分けていない
- ファイル名の大文字小文字が一致していない

### 3. ページ内リンクは動くが画像やスクリプトが壊れる

原因候補:
- ローカル環境前提のパスを使っている
- `/styles.css` のようなルート絶対参照が環境によってズレている

## 確認項目

- `index.html` が root にある
- `pages/*.html` から root へのリンクが `../index.html` になっている
- GitHub 上で `Pages` 設定が `main` / `root` になっている
- 公開 URL でトップと下層ページの両方が表示できる

## 補足

この構成は小規模な静的サイトに向いています。
ビルドツールを入れる場合や、成果物だけを公開したい場合は `docs/` 公開や GitHub Actions デプロイに切り替えた方が管理しやすいです。
