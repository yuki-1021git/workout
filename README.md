# 💪 FORGE — Workout Tracker

> 筋トレ記録アプリ。部位選択からセット記録・重量推移グラフまで一気通貫で管理できる。

---

## 📱 画面構成

| ページ | 説明 |
|--------|------|
| TOP | トレーニング部位を複数選択してスタート |
| Training | 種目・重量・セット数を記録 |
| History | 種目別の重量推移をグラフで確認・前回比較 |

---

## 🛠️ 技術スタック

### バックエンド
- Java 21
- Spring Boot 3.5
- Spring Data JPA
- H2 Database（開発環境）
- MySQL（本番環境）

### フロントエンド
- HTML / CSS / JavaScript
- Chart.js（グラフ描画）

### ツール
- Maven
- Git / GitHub

---

## ✅ 機能一覧

- 部位選択（胸・足・背中・腕・肩）複数選択対応
- 種目ドロップダウン選択（部位別に自動切り替え）
- 重量入力（±5kgボタン＋手入力対応）
- セット記録（1行 = 1セット方式）
- トレーニング履歴のグラフ表示（折れ線グラフ）
- 前回比較・パフォーマンス判定メッセージ

---

## 🚀 起動方法

### 必要な環境
- Java 21以上
- Maven（mvnwで自動解決）

### 手順

```bash
# リポジトリをクローン
git clone https://github.com/yuki-1021git/workout.git

# プロジェクトフォルダに移動
cd workout

# 起動
./mvnw spring-boot:run
```

ブラウザで以下にアクセス

```
http://localhost:8080/
```

---

## 📡 API エンドポイント

| メソッド | URL | 説明 |
|---------|-----|------|
| GET | /api/sessions | セッション一覧取得 |
| POST | /api/sessions | セッション作成 |
| GET | /api/sets?sessionId={id} | セット一覧取得 |
| POST | /api/sets | セット保存 |
| GET | /api/history?exercise={name} | 種目別履歴取得 |

---

## 📁 プロジェクト構成

```
src/main/java/workout/
├── WorkoutApplication.java      # エントリーポイント
├── WorkoutSession.java          # セッションEntity
├── WorkoutSet.java              # セットEntity
├── SessionController.java       # セッションAPI
├── SetController.java           # セットAPI
├── HistoryController.java       # 履歴API
├── SessionRepository.java       # セッションDB操作
└── SetRepository.java           # セットDB操作

src/main/resources/
├── static/                      # フロントエンド
│   ├── index.html
│   ├── training.html
│   ├── history.html
│   ├── style.css
│   ├── app.js
│   ├── training.js
│   └── history.js
└── application.properties       # DB設定（.gitignore対象）
```

---

## 🎨 デザインコンセプト

**FORGE（鍛造）** をテーマにしたダークUIデザイン。

- ベースカラー：`#0a0a0a`
- アクセントカラー：`#e85d26`（オレンジ）
- フォント：Bebas Neue（数字・見出し）/ DM Sans（本文）

---

## 👤 作者

**ユウキ**  
半導体製造業のメンテナンス技術者からWebエンジニアへ転職活動中。  
製造業バックグラウンド × プログラミングを活かしたキャリアを目指す。

GitHub: [@yuki-1021git](https://github.com/yuki-1021git)
