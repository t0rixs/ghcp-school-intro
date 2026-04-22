---
name: github-pages-setup
description: 'Set up GitHub Pages for a static site published from the main branch root. Use when enabling Pages, checking repository settings, or preparing a simple HTML/CSS/JS site for public hosting.'
argument-hint: 'Describe the current repo state and what part of GitHub Pages setup you want help with'
user-invocable: true
disable-model-invocation: false
---

# GitHub Pages Setup

静的サイトを GitHub Pages で公開するときの設定手順を案内するスキルです。
このスキルは、`main` ブランチの root をそのまま公開する前提で使います。

## When to Use

- GitHub Pages を初めて有効化するとき
- `index.html` を含む静的サイトをそのまま公開したいとき
- リポジトリ設定で Pages の公開元を確認したいとき
- 公開URLの確認方法を知りたいとき

## Assumptions

- サイトは HTML / CSS / JavaScript の静的構成である
- 公開したいファイルはリポジトリ root に存在する
- 既定ブランチは `main` である
- 公開元は `main` ブランチの `/ (root)` を使う

## Procedure

1. リポジトリ root に `index.html` があることを確認する。
2. GitHub の対象リポジトリを開く。
3. `Settings` → `Pages` を開く。
4. `Build and deployment` の `Source` を `Deploy from a branch` にする。
5. `Branch` を `main`、フォルダを `/ (root)` に設定して保存する。
6. 数分待って、発行された GitHub Pages URL を確認する。
7. 公開後にトップページと下層ページのリンク切れがないか確認する。

## Validation Checklist

- root に `index.html` がある
- 参照している CSS / JS の相対パスが正しい
- 下層ページからの `../` パスが正しい
- GitHub Pages の公開元が `main` / `root` になっている
- 公開URLで 404 になっていない

## What to Check First When It Fails

- `index.html` のファイル名が正しいか
- 公開元が `docs/` になっていないか
- リンクやアセットのパスがローカル前提の絶対パスになっていないか
- 反映待ちの状態ではないか

## Reference

- [GitHub Pages docs](./reference/github-pages-docs.md)
