// 1. Input variables
let originalPrice = 100.0; // Original price of the item
let discountPercentage = 20; // Discount percentage

// 2. Convert percentage to decimal
let discountDecimal = discountPercentage / 100; // 20 / 100 = 0.2 [2, 13]

// 3. Calculate and store the discount amount
let discountAmount = originalPrice * discountDecimal; // 100 * 0.2 = 20 [1, 5]

// 4. Calculate final price
let finalPrice = originalPrice - discountAmount; // 100 - 20 = 80 [6, 12]

// 5. Display results
console.log("Original Price: $" + originalPrice.toFixed(2));
console.log("Discount Savings: $" + discountAmount.toFixed(2)); // Savings [11]
console.log("Final Price: $" + finalPrice.toFixed(2)); // Final price [11]
