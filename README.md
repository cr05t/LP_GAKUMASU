
# LP_GAKUMASU

LP_GAKUMASU のコード一式です。元プロジェクトは https://www.figma.com/design/ykSWX8L0Kiiy4Ug1f9Gahv/LP_GAKUMASU にあります。

## 実行方法

- 依存関係のインストール: `npm i`
- 開発サーバーの起動: `npm run dev`

## 同一ネットワークで一時共有する方法

1. 開発サーバーをホスト指定で起動: `npm run dev -- --host --port 5173`
2. 起動ログに表示される Network URL（例: `http://192.168.x.x:5173/`）を同じ Wi‑Fi/LAN の相手に共有する
3. 相手からアクセスできない場合は、Windows ファイアウォールで TCP 5173 の受信を一時的に許可する  
   「Windows セキュリティ」→「ファイアウォールとネットワーク保護」→「詳細設定」→「受信の規則」→「新しい規則」→「ポート」→ TCP 5173 を許可。共有後は規則を削除する