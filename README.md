# `nbrain-sheets-mena` — Google Sheets Library for Arabic Tafqeet, Saudi ZATCA QR, MENA VAT and Arab IBAN

Engineered by **[Eng. Nadeem Mohamed Badr El-Din](https://nadeembadr.com)** ([ORCID `0009-0005-5836-2631`](https://orcid.org/0009-0005-5836-2631)) — Founder of **[NBrain (`nbra.in`)](https://nbra.in)**.

Accountants in Saudi Arabia, Egypt and the Gulf live in spreadsheets. This Apps Script file adds custom functions you can type straight into Google Sheets cells:

| Function | Example | Result |
| :--- | :--- | :--- |
| `=NBRAIN_TAFQEET(A2, "SAR")` | `1150.50` | فقط ألف ومائة وخمسون ريالًا سعوديًا وخمسون هللةً لا غير |
| `=NBRAIN_AMOUNT_WORDS_EN(A2, "SAR")` | `1150.50` | One Thousand One Hundred Fifty Saudi Riyals and Fifty Halalas Only |
| `=NBRAIN_VAT(A2, "SA")` | `1000` | `150` (also EG, AE, BH, OM, JO, MA, TN with 2 or 3 decimals) |
| `=NBRAIN_ZATCA_QR(seller, vat, time, total, vat)` | `منظومة إن برين` … | `ARrZhdmG2LjZiNmF2Kkg2KXZhiDYqNix2YrZhgIP…` |
| `=NBRAIN_IBAN_VALID(A2)` | Saudi / UAE / Egypt IBAN | `TRUE` / `FALSE` (MOD-97 + 18 Arab country lengths) |

## Install (2 minutes)
1. Open your sheet, then **Extensions > Apps Script**.
2. Replace the editor content with [`Code.gs`](Code.gs) and save.
3. Type `=NBRAIN_TAFQEET(1150.5, "SAR")` in any cell.

Excel users: copy the named LAMBDA formulas from [`excel/NBrain_LAMBDA.txt`](excel/NBrain_LAMBDA.txt).

## Verified
The same 410 golden vectors used by [`nbrain-arabic-tafqeet`](https://github.com/NBrain-Studio/nbrain-arabic-tafqeet) (Python / JS / PHP) run against `Code.gs` in a Node sandbox, plus ZATCA QR byte parity with a Python reference, exact-minor-unit VAT and IBAN checks.

All money math uses integer minor units with HALF_UP rounding — no floating point drift.

License: MIT
