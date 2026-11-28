# Faster AtCoder Problems

AtCoder Problemsの読み込みを高速化するユーザースクリプト。

## 仕組み

AtCoder Problemsの一番のボトルネックは大量に行われるdocument.querySelectorAllです。
[それを解決するPR](https://github.com/kenkoooo/AtCoderProblems/pull/1567)も存在していますが、まだマージされていません。

そこで、document.querySelectorAllをフックして、特に難易度の円の描画に関するクエリを高速化することで、AtCoder Problemsの読み込みを高速化します。

## インストール

1. [ScriptCat](https://scriptcat.org/ja/)などのユーザースクリプトマネージャーをブラウザにインストールします。
2. 上記のユーザースクリプトマネージャーを使用して、以下のURLからユーザースクリプトをインストールします。

<https://raw.githubusercontent.com/sevenc-nanashi/faster-atcoder-problems/built/faster-atcoder-problems.user.js>

## ライセンス

MIT Licenseで公開しています。
