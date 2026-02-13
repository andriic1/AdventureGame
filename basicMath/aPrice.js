// Original price and discount information
let shirtPrice = 75;
let discountPercent = 10;

// Calculate the discount amount and final price below
// Hint: First convert the percentage to decimal form
let discountDecimal = discountPercent / 100;
let discountAmount = shirtPrice * discountDecimal;
let finalPrice = shirtPrice - discountAmount;

// Your code here:

// Display calculations
console.log("=== Discount Calculator ===");
console.log("Original Price: $" + shirtPrice);
console.log("Discount Percentage: " + discountPercent + "%");

// Add your console.log statements to show the discount amount and final price
console.log("Final Price: $" + finalPrice.toFixed(2));
