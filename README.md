# 25G1116 CI/CD Static Web Service

Azure Static Web Apps と GitHub Actions の提出用デモサイトです。

## Files

- `index.html`: 表示内容
- `style.css`: 画面デザイン
- `script.js`: 現在URLと更新時刻の表示
- `.github/workflows/azure-static-web-apps.yml`: CI/CD設定

## Deploy

`main` ブランチに push すると、GitHub Actions が Azure Static Web Apps にアップロードします。
