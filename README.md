# Example Loans demo

A one-page loan pre-check used in a TestMu AI video about test evidence for program changes.

**Everything here is fictional:** the lender, the 40% policy limit and the applicants. Do not enter real data, and do not use this as lending logic.

- `public/dti.js`: the debt-to-income rule
- `tests/dti.test.mjs`: unit tests (`npm test`)
- `tests/kane/`: browser tests in plain English, run by Kane CLI
- `.github/workflows/loan-checks.yml`: runs both on every pull request

Run it: `npm start`, then open http://localhost:4173

Repository secrets needed for the workflow: `LT_USERNAME` and `LT_ACCESS_KEY`.
