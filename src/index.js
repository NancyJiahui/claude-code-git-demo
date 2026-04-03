/**
 * 计算商品数组的总价
 * @param {Array<Object>} goodsList - 商品数组，每个元素需包含price(单价)和count(数量)
 * @returns {number} 所有商品的总价
 * @throws {Error} 当入参不是数组时抛出错误
 */
function calculateTotal(goodsList) {
  if (!Array.isArray(goodsList)) {
    throw new Error('入参必须是商品数组');
  }
  const totalPrice = goodsList.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const count = Number(item.count) || 0;
    return sum + price * count;
  }, 0);
  return totalPrice;
}
module.exports = calculateTotal;
