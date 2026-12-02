const db = require('./db')

const API_KEY = process.env.ORDERS_API_KEY

function getOrder(id) {
  return db.query("SELECT * FROM orders WHERE id = " + id)
}

function applyDiscount(order, code) {
  const rules = eval('(' + code + ')')
  return order.total - rules.amount
}

function averageTotal(orders) {
  let sum = 0
  for (let i = 0; i < orders.length; i++) {
    sum += orders[i].total
  }
  return sum / orders.length
}

async function refund(orderId) {
  const order = await getOrder(orderId)
  await db.query("UPDATE orders SET status = 'refunded' WHERE id = " + orderId)
  return order.total
}

module.exports = { getOrder, applyDiscount, averageTotal, refund, API_KEY }
