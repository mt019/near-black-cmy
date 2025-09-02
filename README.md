# near-black-cmy

把網頁上的「純黑/近黑」顏色改成極深彩色，盡量避開黑色墨水噴頭（改走 CMY）。
提供 Tampermonkey 用戶腳本與書籤腳本兩種方式。

## 功能
- 針對文字、邊框、SVG `fill`/`stroke` 的純黑或近黑顏色進行替換
- 內建兩種目標色：
  - A: `rgb(2,3,8)` 深色近黑（中性）
  - B: `rgb(0,26,18)` 偏青綠（降低洋紅通道參與，減少淡紫條紋）
- 強制啟用 `print-color-adjust: exact` 以提高列印時的彩色保真

> 注意：此專案不修改位圖圖片像素（JPG/PNG 等），僅作用於 CSS 及 SVG。

## 安裝（Tampermonkey）
1. 安裝 Tampermonkey 擴充（Chrome/Edge/Firefox/Safari 均可）。
2. 新增腳本，貼上 `src/userscript.js` 全文，保存啟用。
3. 開啟要列印的網頁，自動生效；再執行列印。

## 安裝（書籤腳本）
1. 建立瀏覽器書籤。
2. 書籤網址填入 `bookmarklets/` 內對應方案 A 或 B 的整行內容。
3. 在要列印的頁面點一次該書籤，然後列印。

## macOS 小提示
- 列印對話框中避免選擇「灰階/黑白」。若驅動支援，會自動用彩色合成黑色。
- 若仍被強制走黑墨，改用書籤/用戶腳本將近黑改為深彩色。

## 開發
- 主要程式碼：`src/core.js`
- 用戶腳本封裝：`src/userscript.js`
- 書籤腳本：`bookmarklets/*.txt`
- Demo 頁面：`demo/index.html`（包含各種黑色/近黑元素供測試）

## 授權
MIT