# igxDatePicker カレンダーのフォント、背景色などのスタイルを設定する

IgxDatePicker のカレンダーの配色を、テーマで変更するサンプルです。
Sass の関数 `calendar-theme` で、ヘッダーやコンテンツの背景色、文字色などを指定します。作成したテーマを `tokens` で適用すると、カレンダーの見た目が変わります。
このサンプルでは、ダイアログ表示の IgxDatePicker に、緑のヘッダーと黄色のコンテンツ領域を指定しています。

詳しい解説は、KB 記事「[igxDatePicker カレンダーのフォント、背景色などのスタイルを設定する](https://kb.jp.infragistics.com/?p=5754)」を参照してください。

## ポイント

- [src/app/home/home.scss](src/app/home/home.scss): `calendar-theme` でヘッダー、ピッカー、コンテンツ、本日、選択日などの色を指定し、`:host ::ng-deep` の中で `tokens` を使って適用しています。
- [src/app/home/home.html](src/app/home/home.html): ダイアログ表示 (`mode="dialog"`) の `igx-date-picker` を配置しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
