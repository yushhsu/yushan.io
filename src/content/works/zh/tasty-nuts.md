---
title: "Tasty Nuts — 電商網站前端實作"
slug: tasty-nuts
order: 3
summary: "多頁式的堅果電商，有購物車、結帳和月配送。2021 年 UI 設計和整個前端都由我手寫完成；2026 年我用 AI 協助回頭修正無障礙問題，並補完當初沒做好的功能。"
cover: tastynuts-cover.jpg
coverAlt: ""
meta:
  - { label: "角色", value: "UI 設計、前端開發" }
  - { label: "時間", value: "2021 · 2026 更新" }
  - { label: "技術", value: "HTML、SCSS、Bootstrap 5、JavaScript、axios" }
links:
  - { label: "網站", href: "https://yushhsu.github.io/NUTS-final/" }
  - { label: "GitHub", href: "https://github.com/yushhsu/NUTS-final" }
overview:
  - { label: "專案介紹", text: "Tasty Nuts 是販售堅果和禮盒的網路商店，是六角學院前端工程訓練營的結業專案。使用者可以瀏覽商品、加入購物車、結帳，也能訂閱月配送。" }
  - { label: "我的角色", text: "UI 由我設計，使用者看得到的每一頁都由我用 HTML、SCSS、JavaScript 手寫完成，沒有套版，也沒有用 AI 工具。後端和 API 由組員用 .NET 開發。" }
  - { label: "2026 更新", text: "五年後，我用 Claude 當 coding assistant 回頭檢視這個專案：依 WCAG 2.1 AA 檢查、補完當初沒做好的功能，並更新視覺設計。" }
next: strategic-and-service-design
---

<div class="cs-split cs-split--center">
<img src="/images/tastynuts-desktop.jpg" alt="Tasty Nuts 商品列表頁的桌機版，有分類選單和商品卡片" loading="lazy">
<img src="/images/tastynuts-mobile.jpg" alt="Tasty Nuts 商品列表頁的手機版" class="cs-img-small" loading="lazy">
</div>

<section class="cs-section">
<h2 class="cs-label">我做了什麼</h2>
<div class="cs-body">

- **完整的購物流程：** 商品列表 → 購物車 → 訂單資料 → 確認 → 完成，另外還有會員頁、月配送方案和後台。
- **商品資料由 API 提供，不是寫死的：** 商品列表透過 axios 取得資料，後端更新商品時，前端不用改程式。
- **在 Bootstrap 5 上用 SCSS 寫自己的樣式：** 格線和元件用 Bootstrap，視覺樣式由我自己寫，沒有套現成的佈景主題。
- **依斷點調整的 RWD 版面：** 手機版導覽列會收合，部分元素在手機和桌機各有一個版本，讓兩種版面都維持清楚的層級。
- **前後端完整串接：** 每一頁都串上組員的 API，一路到結帳，金流串接第三方金流的測試環境。

</div>
</section>

<section class="cs-section">
<h2 class="cs-label">2026 更新</h2>
<div class="cs-body">

這個專案做在我進 ASUS 之前。依照 WCAG 2.1 AA 做了三年設計之後，我回頭修正當初沒注意到的地方。要改什麼由我決定，每一項改動上線前都經過我檢查和測試。

- **無障礙：** 頁面語言改成中文，螢幕報讀器才會用正確的發音；只有 icon 的連結補上名稱，點擊範圍加大到 44×44px；補上 main、footer 地標和正確的標題結構；修正連結包在按鈕裡等錯誤的 HTML。
- **補完功能：** 分類篩選和分頁在原本的設計裡就有，但一直不能用，現在都能正常運作，選到的分類和頁碼也會記在網址上。
- **視覺更新：** 新的字級系統、更溫暖的配色，以及更輕盈的版面。

商品列表頁的 Lighthouse 無障礙分數從 90 分提升到 100 分，HTML 驗證錯誤從 15 個降到 0 個。頁面語言設錯這個問題 Lighthouse 沒有抓到，是我手動檢查出來的，就像我在 ASUS 時會拿設計規格對照上線的頁面一樣。

</div>
</section>

<section class="cs-section">
<h2 class="cs-label">收穫</h2>
<div class="cs-body">

2021 年的程式碼證明我能獨立做出完整的網站；2026 年的更新則呈現我現在和 AI 合作的方式：方向由我決定，AI 加快實作，最後由我把關結果。

</div>
</section>
