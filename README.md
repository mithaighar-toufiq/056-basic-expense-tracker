# #56 Basic Expense Tracker — Beginner

An INR expense tracker with categories and a breakdown chart.

## Features
- Add, edit and delete expenses with validation (title, amount > ₹0, date)
- 8 categories, filter by category and by month, shown-total
- Current-month total plus inline SVG category breakdown chart with percentages
- INR formatting (en-IN) and localStorage persistence

## How to run
Open `index.html` in any browser (double-click works, `file://` is fine). No internet, build step or server needed.

## Tech
Single self-contained HTML file: inline CSS and vanilla JavaScript, localStorage for data. No CDN, fonts, images or APIs.

## Limitations
Data lives only in this browser; no backup, export or sync. Amounts are expenses only — no income tracking.

Built by MITHAIGHAR TOUFIQ
