/**
 * Short-term lending: total interest charged as a percentage of the principal,
 * based on full repayment timing (calendar days from advance to repayment).
 *
 * Tiers: 20% same day · 30% within 7 days · pro-rata from 30% to 50% between day 8 and day 29 · 50% from day 30 onward.
 */

export const INTEREST_SAME_DAY_PCT = 20
export const INTEREST_WITHIN_7_DAYS_PCT = 30
export const INTEREST_DAY_30_PCT = 50
export const PRO_RATA_START_DAY = 7
export const PRO_RATA_END_DAY = 30

/** Integer days from advance date to full repayment (0 = same calendar day). */
export function totalInterestPercentOfPrincipal(daysFromAdvanceToRepay: number): number {
  const d = Math.floor(Math.min(365, Math.max(0, daysFromAdvanceToRepay)))
  if (d === 0) return INTEREST_SAME_DAY_PCT
  if (d <= PRO_RATA_START_DAY) return INTEREST_WITHIN_7_DAYS_PCT
  if (d >= PRO_RATA_END_DAY) return INTEREST_DAY_30_PCT
  const span = PRO_RATA_END_DAY - PRO_RATA_START_DAY
  return INTEREST_WITHIN_7_DAYS_PCT + ((INTEREST_DAY_30_PCT - INTEREST_WITHIN_7_DAYS_PCT) * (d - PRO_RATA_START_DAY)) / span
}

export function interestAmountRand(principal: number, daysFromAdvanceToRepay: number): number {
  const p = Math.max(0, principal)
  const pct = totalInterestPercentOfPrincipal(daysFromAdvanceToRepay)
  return (p * pct) / 100
}

export function totalRepaymentRand(principal: number, daysFromAdvanceToRepay: number): number {
  const p = Math.max(0, principal)
  return p + interestAmountRand(p, daysFromAdvanceToRepay)
}

export const LENDING_INTEREST_TERMS_SHORT = `Interest on the principal is determined only by how soon you repay in full after the advance: ${INTEREST_SAME_DAY_PCT}% if you repay on the same calendar day; ${INTEREST_WITHIN_7_DAYS_PCT}% if you repay within 7 calendar days (after the advance date); between day ${PRO_RATA_START_DAY + 1} and day ${PRO_RATA_END_DAY - 1} the rate rises pro-rata from ${INTEREST_WITHIN_7_DAYS_PCT}% toward ${INTEREST_DAY_30_PCT}%; and ${INTEREST_DAY_30_PCT}% if repayment is on or after day ${PRO_RATA_END_DAY}.`

export const LENDING_INTEREST_TERMS_FULL = [
  `Total interest is expressed as a percentage of the amount lent (the principal). It does not compound in this calculator; it is the fee for the borrowing period until you repay in full.`,
  `Same calendar day: if you return the full principal on the same calendar day as the advance, total interest is ${INTEREST_SAME_DAY_PCT}% of the principal.`,
  `Within 7 days: if you repay in full on calendar day 1 through 7 after the advance date (i.e. after same day, but no later than day ${PRO_RATA_START_DAY}), total interest is ${INTEREST_WITHIN_7_DAYS_PCT}% of the principal.`,
  `After day ${PRO_RATA_START_DAY}, before day ${PRO_RATA_END_DAY}: total interest increases pro-rata (in equal steps per day) from ${INTEREST_WITHIN_7_DAYS_PCT}% at the end of day ${PRO_RATA_START_DAY} to ${INTEREST_DAY_30_PCT}% just before the end of day ${PRO_RATA_END_DAY - 1}.`,
  `Day ${PRO_RATA_END_DAY} and after: if you repay on or after calendar day ${PRO_RATA_END_DAY} from the advance date, total interest is ${INTEREST_DAY_30_PCT}% of the principal.`,
  `Amounts you owe: Interest = Principal × (Interest % ÷ 100). Total repayment = Principal + Interest. This demo does not include other fees or charges.`,
]
