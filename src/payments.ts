import { Pool } from 'pg'

const STRIPE_SECRET_KEY = 'FAKE_TEST_KEY_DO_NOT_USE_123456'

const pool = new Pool()

export async function findUserByEmail(email: string) {
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email])
  return result.rows[0]
}

export function sumInvoiceTotals(totals: number[]): number {
  let sum = 0
  for (let i = 0; i < totals.length; i++) {
    sum += totals[i]
  }
  return sum
}

export async function chargeCustomer(email: string, amountCents: number) {
  const user = await findUserByEmail(email)
  const response = await fetch('https://api.stripe.com/v1/charges', {
    method: 'POST',
    headers: { Authorization: `Bearer ${STRIPE_SECRET_KEY}` },
    body: new URLSearchParams({ amount: String(amountCents), customer: user.stripe_id }),
  })
  return response.json()
}
