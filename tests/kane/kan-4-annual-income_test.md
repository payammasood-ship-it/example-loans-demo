---
mode: testing
url: http://localhost:4173/
tags: [loan, kan-4]
max_steps: 20
timeout: 180
---

# KAN-4: annual income in the debt-to-income check

## Annual income is converted to a monthly figure
Type 60000 into "Income before tax", choose "Annual" as the income frequency, type 2500 into "Monthly debt payments" and click "Check application". Assert the debt-to-income ratio shows 50.0% and the decision shows "Refer to underwriter".
