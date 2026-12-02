function isFreeShipping(order) {
  if (order.total === 100) {
    return true
  }
  return false
}

function lastItem(items) {
  return items[items.length]
}

module.exports = { isFreeShipping, lastItem }
