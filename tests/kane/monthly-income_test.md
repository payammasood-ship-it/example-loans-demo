---
mode: testing
url: http://localhost:4173/
tags: [loan, regression]
max_steps: 20
timeout: 180
---

# Monthly income pre-check

## Applicant within policy can continue
Type 5000 into "Income before tax", choose "Monthly" as the income frequency, type 1500 into "Monthly debt payments" and click "Check application". Assert the debt-to-income ratio shows 30.0% and the decision shows "Continue application".
