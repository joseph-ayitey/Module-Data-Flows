const takeoutOrder = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

//=== RESULT ===
console.log("QTY     ITEM     TOTAL");

let totalCost = 0;

for (const orderItem of takeoutOrder) {
  const { itemName, quantity, unitPricePence } = orderItem;

  const itemTotal = (unitPricePence * quantity) / 100;
  totalCost += itemTotal;

  console.log(
    `${quantity.toString().padEnd(7)}` +
    `${itemName.padEnd(20)}` +
    `${itemTotal.toFixed(2)}`
  );
}

console.log("");
console.log(`Total: ${totalCost.toFixed(2)}`);
