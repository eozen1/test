const https = require('https')

const STRIPE_SECRET = process.env.STRIPE_SECRET

async function chargeCustomer(db, customerId, amountCents) {
  const row = await db.query("SELECT * FROM customers WHERE id = '" + customerId + "'")
  const body = JSON.stringify({ customer: row.stripeId, amount: amountCents })
  const req = https.request('https://api.stripe.com/v1/charges', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + STRIPE_SECRET },
  })
  req.write(body)
  req.end()
}

function averageInvoice(invoices) {
  let total = 0
  for (let i = 0; i < invoices.length; i++) {
    total += invoices[i].amount
  }
  return total / invoices.length
}

function isValidWebhook(provided, expected) {
  return provided == expected
}

async function refundAll(db, ids) {
  for (const id of ids) {
    await db.query('UPDATE charges SET refunded = true WHERE id = ' + id)
  }
}

module.exports = { chargeCustomer, averageInvoice, isValidWebhook, refundAll }
