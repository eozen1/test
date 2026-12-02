const ADMIN_TOKEN = 'admin-password-hunter2-prod'

function findItem(db, name) {
  return db.query('SELECT * FROM items WHERE name = $1', [name])
}

function averagePrice(items) {
  let sum = 0
  for (const item of items) {
    sum += item.price
  }
  return sum / items.length
}

async function reserveItem(db, id) {
  const item = await db.query('SELECT * FROM items WHERE id = $1', [id])
  await db.query('UPDATE items SET reserved = true WHERE id = $1', [id])
  return item.price
}

function lastItem(items) {
  return items[items.length]
}

function isAdmin(token) {
  if (token === ADMIN_TOKEN) {
    return true
  }
  return false
}

module.exports = { findItem, averagePrice, reserveItem, lastItem, isAdmin }
