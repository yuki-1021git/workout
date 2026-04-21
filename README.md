# FORGE - Workout Tracker

FORGE は、筋トレ記録をシンプルに残し、種目ごとの重量推移を確認できるトレーニング管理アプリです。

## Overview

- 部位を選択してトレーニング開始
- 種目、重量、セット数を入力してセッションを保存
- 種目ごとの履歴をグラフで確認
- 前回記録との比較表示

## Screens

- Top: 部位選択とトレーニング開始
- Training: 種目選択、重量調整、セット記録
- History: 重量推移グラフと前回比較

## Tech Stack

- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- H2 Database
- HTML / CSS / JavaScript
- Chart.js
- Maven Wrapper

## Getting Started

### Run locally

1. リポジトリをクローン
2. 以下を実行

```bash
./mvnw spring-boot:run
```

Windows PowerShell の場合:

```powershell
.\mvnw.cmd spring-boot:run
```

起動後は以下にアクセスできます。

- App: http://localhost:8080/
- H2 Console: http://localhost:8080/h2-console

## Data

- 開発用DBは H2 のインメモリ設定です
- アプリ停止でデータは消えます

## API

- GET /api/sessions
- POST /api/sessions
- GET /api/sets?sessionId={id}
- POST /api/sets
- GET /api/history?exercise={exercise}

## Portfolio Direction

今後、ポートフォリオ用途として以下を追加予定です。

- README の改善
- 画面キャプチャの追加
- ER図や画面遷移図の追加
- 使用技術と設計意図の明文化
- 今後の改善案の整理

## Author

- GitHub: yuki-1021git