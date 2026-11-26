// =============================================================
// 先生が設定するところ
// =============================================================
// いつもの GAMBA の AI（Cloudflare の gamba-api）を使います。APIキーは gamba-api の中にあり、ここには書きません。
// gamba-api は、realizefield.github.io などの許可したサイトからしか使えません。アプリは GitHub Pages に置いてください。
// gamba-api に今ある「kaneryo_chat」の機能で採点するので、gamba-api の書きかえは必要ありません。
// 空にすると、AI採点の代わりに「採点用の文章をコピー」が出ます。
var API_URL = "https://gamba-api.kogentext.workers.dev";
var APP_TOKEN = "";

// ---- 先生の記録用（Google Apps Script）----
// 生徒が採点するたびに、先生のスプレッドシート「小論文ログ」に記録が残ります。手順は teacher/README.txt。
// GAS_URL は Apps Script のウェブアプリのURL（末尾 /exec）、GAS_TOKEN は Apps Script の APP_TOKEN と同じ合言葉。
// 空のままなら記録はしません（アプリはそのまま使えます）。
var GAS_URL = "https://script.google.com/macros/s/AKfycbwoFBy0ZVJpZAJYfo-kKVJZK6nD18KruRAtV2cBpWN7OnQwlyNRHDfyjZarToUv-P7L/exec";
var GAS_TOKEN = "otsu2026kogen";
