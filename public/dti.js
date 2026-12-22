// Debt-to-income (DTI) pre-check for the Example Loans demo.
// Fictional policy: DTI of 40% or less can continue; anything higher goes to an underwriter.
export const MAX_DTI = 40;

export function monthlyIncome(amount, frequency) {
  return frequency === 'annual' ? amount / 12 : amount;
}

export function preCheck({ income, frequency, monthlyDebt }) {
  const monthly = monthlyIncome(income, frequency);
  if (!(monthly > 0) || !(monthlyDebt >= 0)) {
    return { ok: false, message: 'Enter an income above 0 and a monthly debt of 0 or more.' };
  }
  const dti = Math.round((monthlyDebt / monthly) * 1000) / 10;
  return { ok: true, dti, decision: dti <= MAX_DTI ? 'Continue application' : 'Refer to underwriter' };
}
