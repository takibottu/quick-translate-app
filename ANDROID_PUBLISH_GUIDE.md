# Quick Translate Android アプリ公開ガイド

## 📋 概要

このガイドでは、Quick TranslateアプリをGoogle Playストアに公開するまでの手順を説明します。

---

## 🔧 事前準備（完了済み）

- ✅ Expoプロジェクト作成
- ✅ アプリUI実装
- ✅ EAS Build設定（eas.json）
- ✅ Expoアカウント作成
- ✅ パッケージ名: `com.sukabou.quicktranslate`

---

## 📱 Step 1: EAS CLIでログイン

ターミナルで以下を実行：

```bash
cd c:\Users\takib\Dropbox\taki_taki\Antigravity_maiking\quick-translate-app
npx eas-cli login
```

- メールアドレスまたはユーザー名を入力
- パスワードを入力

---

## 📦 Step 2: プロジェクトをExpoに登録

```bash
npx eas-cli init
```

- プロジェクト名を確認して`Y`を入力
- これでExpoダッシュボードにプロジェクトが登録されます

---

## 🔨 Step 3: Androidアプリをビルド

### テスト用APKをビルド（開発者向け）

```bash
npx eas-cli build --platform android --profile preview
```

- ビルドには5〜15分かかります
- 完了するとダウンロードURLが表示されます
- APKファイルをダウンロードしてAndroidスマホにインストール可能

### 本番用AABをビルド（Google Play用）

```bash
npx eas-cli build --platform android --profile production
```

---

## 🏪 Step 4: Google Play Console登録

1. https://play.google.com/console にアクセス
2. **開発者アカウント作成**（$25の一回払い）
3. 必要な情報を入力：
   - 開発者名
   - メールアドレス
   - 電話番号
   - 支払い情報

---

## 📤 Step 5: アプリをGoogle Playに提出

### 5.1 新しいアプリを作成
1. Google Play Consoleで「アプリを作成」
2. アプリ名：`Quick Translate`
3. デフォルト言語：日本語
4. アプリまたはゲーム：アプリ
5. 無料または有料：無料

### 5.2 ストア掲載情報を設定
- **アプリ名**: Quick Translate
- **短い説明**: 外国語を日本語に翻訳し、返信を簡単に作成
- **詳しい説明**: アプリの機能を詳しく説明
- **スクリーンショット**: アプリ画面のスクリーンショット（必須）
- **アイコン**: 512x512のアプリアイコン

### 5.3 AABファイルをアップロード
1. 「リリース」→「本番環境」→「新しいリリースを作成」
2. ビルドしたAABファイルをアップロード
3. リリースノートを入力
4. 審査に提出

---

## ⏱ 審査期間

- 初回審査：通常1〜7日
- 更新審査：通常数時間〜1日

---

## 📁 プロジェクト構成

```
quick-translate-app/
├── App.tsx          # メインアプリコンポーネント
├── index.js         # エントリーポイント
├── app.json         # Expo設定
├── eas.json         # EAS Build設定
├── package.json     # 依存関係
└── assets/
    └── images/
        └── icon.png # アプリアイコン
```

---

## 🔗 関連リンク

- Expo Dashboard: https://expo.dev
- Google Play Console: https://play.google.com/console
- EAS Build ドキュメント: https://docs.expo.dev/build/introduction/

---

## ❓ トラブルシューティング

### ビルドエラーが発生した場合
```bash
npx eas-cli build --platform android --profile preview --clear-cache
```

### ログイン状態を確認
```bash
npx eas-cli whoami
```

### ログアウト
```bash
npx eas-cli logout
```
