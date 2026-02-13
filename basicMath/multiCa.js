// Order information
let basePrice = 49.99;
let quantity = 2;
let discountPercent = 15;
let taxRate = 8; // 8% sales tax
// Calculate subtotal (price * quantity)
let baseTotal = basePrice * quantity;
// Your code here:
// Hint: First convert the percentage to decimal form
let discountDecimal = discountPercent / 100;

// Calculate discount
let discountDe = baseTotal + discountDecimal;
// Hint: Remember to convert percentage to decimal first
let taxr = taxRate * 1;
let disc = discountPercent * 1;
let taxR = taxr + disc;
let summ = taxr + disc + baseTotal;

// Your code here:

let totalPri = taxR - baseTotal;
let totalPri1 = discountDe - totalPri;
let totalPr = totalPri + totalPri1;
// Calculate tax on the discounted amount
// Your code here:
// Display the detailed calculation
console.log("=== Order Details ===");
// Add your console.log statements to show each step of the calculation
console.log("Discount: %" + discountDecimal);
console.log("Tax rate: %" + taxR);
console.log("Total: $" + totalPr);
