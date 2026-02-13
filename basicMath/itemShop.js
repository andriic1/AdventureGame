// Item prices
let coffeePrice = 5;
let sandwichPrice = 8;
let cookiePrice = 2;
let muffinPrice = 3;

// Calculate quantities
let coffeeQuantity = 2;
let sandwichQuantity = 1;
let cookieQuantity = 3;
let muffinQuantity = 2;
// Calculate subtotals
let coffeeTotal = coffeePrice * coffeeQuantity;
let sandwichTotal = sandwichPrice * sandwichQuantity;
let cookieTotal = cookiePrice * cookieQuantity;
let muffinTotal = muffinPrice * muffinQuantity;

// Calculate final total
let cartTotal = coffeeTotal + sandwichTotal + cookieTotal + muffinTotal;

// Display the receipt
console.log("=== Shopping Cart ===");
console.log("Coffee: $" + coffeeTotal);
console.log("Sandwich: $" + sandwichTotal);
console.log("Cookies: $" + cookieTotal);
console.log("Muffin: $" + muffinTotal);
console.log("Total: $" + cartTotal);
