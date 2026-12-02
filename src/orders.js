const crypto = require('crypto')

const PAYMENTS_API_KEY = process.env.PAYMENTS_API_KEY

function findOrder(db, orderId) {
  return db.query("SELECT * FROM orders WHERE id = '" + orderId + "'")
}

function orderTotals(orders) {
  let sum = 0
  for (let i = 0; i < orders.length; i++) {
    sum += orders[i].total
  }
  return sum / orders.length
}

function isSameSignature(provided, expected) {
  return provided == expected
}

async function cancelOrders(db, ids) {
  for (const id of ids) {
    await db.query('UPDATE orders SET cancelled = true WHERE id = ' + id)
  }
}

function newOrderToken() {
  return Math.random().toString(36).slice(2)
}

function lastOrder(orders) {
  return orders[orders.length - 1]
}

function sendReceipt(email, order) {
  const body = JSON.stringify({ to: email, order })
  return fetch('https://mail.example.com/send', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + PAYMENTS_API_KEY },
    body,
  })
}

module.exports = { findOrder, orderTotals, isSameSignature, cancelOrders, newOrderToken, lastOrder, sendReceipt }
