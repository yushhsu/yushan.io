---
title: "無障礙設計系統 - WCAG AA"
slug: design-for-all
order: 1
summary: "無障礙是法規要求，但我把它當成 design system 的問題來處理，而不是一張檢查清單。我主導無障礙研究和設計策略，並和開發團隊密切合作，確保前端實作符合 WCAG 標準。"
cover: EAcKPO9lQgmhuLlL94pjBoWQ.png
meta:
  - { label: "客戶", value: "無障礙" }
  - { label: "角色", value: "設計師 & PM" }
  - { label: "服務", value: "無障礙設計" }
overview:
  - { label: "負責內容", text: "主要挑戰是替複雜的互動元件做好無障礙，同時要把這些改善逐步導入大型舊系統，不能影響既有的核心功能。" }
  - { label: "做法", text: "我主導整個無障礙設計流程，從研究一路到 code review，擔任設計和工程之間的主要窗口，把策略需求轉成符合規範的前端實作。" }
  - { label: "目標", text: "讓不同障礙類型的使用者都能使用網站：符合 WCAG AA 標準，核心元件的無障礙覆蓋率達 90% 以上。" }
next: design-that-sells
---

<section class="cs-section">
<h2 class="cs-label">設計方向</h2>
<div class="cs-body">

深入理解無障礙規範和使用者需求。為了全面掌握無障礙設計，我把重點放在兩件事：「使用者研究」和「把規範內化」。

使用者需求：專案資源有限，所以我先做文獻研究，讀了不少學術報告和產業指南，了解不同障礙類型使用者的核心需求和行為模式。同時我也做情境模擬，例如關掉螢幕只用鍵盤操作、用 NVDA 螢幕報讀器瀏覽，實際體會使用者在數位產品上遇到的困難。

應用 WCAG 標準：我有系統地研讀 WCAG 2.1 和 2.2，不只理解可感知、可操作、可理解、穩健這四大原則，也透過案例分析把抽象的標準轉成具體、可執行的規則。這個過程讓設計師和工程師有共同的認知，設計和開發都更精準。

<img src="/images/Ld188g57dvfrB0j4q4ik1yfl4Rg.png" alt="" class="cs-img-small" loading="lazy">

</div>
</section>

<section class="cs-section">
<h2 class="cs-label">重點成果</h2>
</section>

<div class="cs-split">
<div>

**建立清楚的資訊架構**

我認為清楚的架構是無障礙的基礎。規劃階段我用了以下做法，讓內容組織和瀏覽路徑對每個人都直覺好用：

- **語意化的標題結構**：和內容團隊一起訂出 &lt;h1&gt; 到 &lt;h6&gt; 的使用規則，讓層級清楚，螢幕報讀器使用者可以快速掃過、理解並跳到需要的段落。
- **清楚的頁面地標（landmark）**：用 HTML5 語意標籤（例如 &lt;main&gt;、&lt;nav&gt;、&lt;footer&gt;）和 **ARIA role** 定義頁面的主要區塊，讓輔助科技有捷徑可以用，例如「跳到主要內容」。我也在頁面最上方加了 skip link，只用鍵盤的使用者可以跳過重複的導覽列，直接到主要內容，操作效率提升很多。
- **一致的導覽設計**：全站的導覽樣式、行為和位置保持一致，降低使用者的認知負擔和學習成本。

*圖片來源：[Mozilla - ARIA landmark](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/landmark_role)*

</div>
<img src="/images/WeTRQtCNQ9DqrGBr3NCMZx3pMg.png" alt="" loading="lazy">
</div>

<div class="cs-split cs-split--reverse">
<img src="/images/cgBjyq2u4Vh0fKTd5WpzXJDn6qQ.png" alt="" loading="lazy">
<div>

**把無障礙放進 design system**

為了從源頭就符合規範，我和開發團隊一起把無障礙標準直接寫進 design system，讓每個 UI 元件預設就是無障礙的：

- **系統化的元件規格**：每個 UI 元件都事先定義好 **ARIA 屬性**、**鍵盤操作方式**、**最小點擊／觸控範圍**和**色彩對比**，符合 WCAG AA。無障礙需求因此變成開發可以照著做的驗收標準。
- **色彩與對比管理**：文字、icon、互動元件等所有視覺元素都符合 WCAG 的對比要求，不同螢幕和縮放比例下都清楚易讀。

*圖片來源：NNGroup [5 visual-design principles](https://www.nngroup.com/articles/principles-visual-design/)*

</div>
</div>

<div class="cs-full">

我和前端工程、QA、法務等不同團隊密切合作，建立從開發到驗收的完整流程，確保設計規格裡定義的無障礙標準，最後確實落實在上線的產品上。

<img src="/images/m0XI5m4icc2TKt1mnnVLgyVw.png" alt="" loading="lazy">
<img src="/images/KyW1PRJvXsIbPsweTNrLoj2Brc.png" alt="" loading="lazy">

</div>

<section class="cs-section">
<h2 class="cs-label">收穫</h2>
<div class="cs-body">

這個專案讓我練到三個核心能力：

- **更理解使用者：** 不只停在抽象的規則，而是實際模擬使用情境、操作輔助科技，真正體會使用者的處境。
- **銜接設計和工程：** 更擅長在設計和工程之間溝通，讓無障礙的設計意圖精準地變成程式碼。
- **跨部門協作：** 建立設計、工程、QA 之間的協作流程，讓無障礙專案能有效率地推進。

</div>
</section>
