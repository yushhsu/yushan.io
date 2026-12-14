---
title: "Tasty Nuts — E-Commerce Front-End Build"
slug: tasty-nuts
order: 3
summary: "A multi-page nut shop with cart, checkout, and monthly delivery. I designed the UI and hand-coded the entire front end in 2021, then revisited it in 2026 with AI to fix accessibility and finish missing features."
cover: tastynuts-cover.jpg
coverAlt: ""
meta:
  - { label: "Role", value: "UI design & front-end development" }
  - { label: "Timeline", value: "2021 · updated 2026" }
  - { label: "Stack", value: "HTML, SCSS, Bootstrap 5, JavaScript, axios" }
links:
  - { label: "Live site", href: "https://yushhsu.github.io/NUTS-final/" }
  - { label: "GitHub", href: "https://github.com/yushhsu/NUTS-final" }
overview:
  - { label: "The project", text: "Tasty Nuts is an online shop for nuts and gift boxes, built as the capstone of the Hexschool Front-End Bootcamp. Shoppers can browse products, add items to a cart, check out, and sign up for a monthly delivery plan." }
  - { label: "My role", text: "I designed the UI and wrote every page a user sees, in hand-coded HTML, SCSS, and JavaScript, with no templates and no AI tools. My teammate built the .NET back end and API." }
  - { label: "2026 update", text: "Five years later, I came back to the project with Claude as a coding assistant to audit it against WCAG 2.1 AA, finish features that never worked, and refresh the visual design." }
next: strategic-and-service-design
---

<div class="cs-split cs-split--center">
<img src="/images/tastynuts-desktop.jpg" alt="Tasty Nuts product listing page on desktop, with category list and product cards" loading="lazy">
<img src="/images/tastynuts-mobile.jpg" alt="Tasty Nuts product listing page on mobile" class="cs-img-small" loading="lazy">
</div>

<section class="cs-section">
<h2 class="cs-label">What I built</h2>
<div class="cs-body">

- **The full purchase flow:** menu → cart → order details → confirmation → success, plus member pages, the monthly delivery plan, and an admin view.
- **Product data from the API, not hard-coded:** product lists render through axios, so the catalog updates from the back end without changing the front end.
- **My own styles in SCSS on top of Bootstrap 5:** Bootstrap for the grid and components, and the visual layer written by me instead of a ready-made theme.
- **Responsive layouts that change at breakpoints:** the navigation collapses on mobile, and some elements have separate mobile and desktop versions so each layout keeps its own hierarchy.
- **Connected end to end:** every page is wired to my teammate's API, through to checkout on a third-party payment gateway's test environment.

</div>
</section>

<section class="cs-section">
<h2 class="cs-label">2026 update</h2>
<div class="cs-body">

I built this before ASUS. After three years of working to WCAG 2.1 AA, I went back to the code and fixed what I'd missed. I decided what to change, and I reviewed and tested every change before it shipped.

- **Accessibility:** set the page language to Chinese so screen readers pronounce it correctly, gave icon-only links accessible names and 44×44px touch targets, added main and footer landmarks and a real heading structure, and fixed invalid markup like links nested inside buttons.
- **Missing features:** the category filter and pagination were in the original design but never worked. Both work now, and the selected category and page are kept in the URL.
- **Visual refresh:** a new type scale, a warmer palette, and a lighter layout.

On the product listing page, the Lighthouse accessibility score went from 90 to 100, and HTML validation errors dropped from 15 to 0. Lighthouse didn't flag the wrong page language, so I checked that one by hand, the same way I reviewed specs against shipped pages at ASUS.

</div>
</section>

<section class="cs-section">
<h2 class="cs-label">Feedback definition</h2>
<div class="cs-body">

The 2021 code shows what I can build on my own. The 2026 update shows how I work with AI now: I set the direction, AI speeds up the implementation, and I check the result.

</div>
</section>
