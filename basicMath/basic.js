let basePrice = 49.99;
let quantity = 2;
let discountPercent = 15;
let taxRate = 8;
// Calculate subtotal
let subtotal = basePrice * quantity;
// Calculate discount
let discountDecimal = discountPercent / 100;
let discountAmount = subtotal * discountDecimal;
let priceAfterDiscount = subtotal - discountAmount;
// Calculate tax
let taxDecimal = taxRate / 100;
let taxAmount = priceAfterDiscount * taxDecimal;
let finalPrice = priceAfterDiscount + taxAmount;
console.log("=== Order Details ===");
console.log("Subtotal: $" + subtotal);
console.log("Discount (" + discountPercent + "%): -$" + discountAmount);
console.log("Price After Discount: $" + priceAfterDiscount);
console.log("Tax (" + taxRate + "%): $" + taxAmount);
console.log("-----------------------");
console.log("Final Price: $" + finalPrice);
