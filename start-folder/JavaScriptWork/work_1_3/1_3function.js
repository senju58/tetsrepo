const getTotalPrice = (price, quantity) => `合計金額は${price * quantity}円です`;


const addTax = (total) => `${total * 1.1}`;


const totalPrice = 1000 * 2; // 数値として保持
const total = getTotalPrice(1000, 2); // 文字列
console.log(`税抜金額は${totalPrice}円です`);
const taxedTotal = addTax(totalPrice);
console.log(`税込金額は${taxedTotal}円です`);
