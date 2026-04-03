/**
 * 计算商品数组的总价
 * @param {Array<Object>} goodsList - 商品数组，每个元素需包含以下属性：
 *   @param {number} goodsList[].price - 商品单价
 *   @param {number} goodsList[].count - 商品数量
 * @returns {number} 所有商品的总价（单价 × 数量 求和）
 * @throws {Error} 当入参不是数组时抛出错误
 */
function calculateTotal(goodsList) {
  // 1. 校验入参类型，确保是数组
  if (!Array.isArray(goodsList)) {
    throw new Error('入参必须是商品数组');
  }

  // 2. 使用 reduce 累加总价：对每个商品计算 单价×数量，再求和
  const totalPrice = goodsList.reduce((sum, item) => {
    // 安全处理：将单价和数量转为数字，非数字值按 0 处理，避免出现 NaN
    const price = Number(item.price) || 0;
    const count = Number(item.count) || 0;
    // 累加当前商品的小计
    return sum + price * count;
  }, 0); // 初始累加值为 0

  // 3. 返回最终总价
  return totalPrice;
}

// 导出函数，方便其他文件引用
module.exports = calculateTotal;
