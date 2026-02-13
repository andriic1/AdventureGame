let itemPrice = 4.99; // Price per item
let quantity = 3; // Number of items
let shippingFee = 2.5; // Shipping fee

let totalPrice = itemPrice * quantity + shippingFee;

console.log("===Receipt===");
console.log(`Total price: $${totalPrice.toFixed(2)}`);

//Changed basePrice to itemPrice to match the variable used in the calculation.
//Fixed the typo in shippingFee (was shipingFee).
//Removed the duplicate assignment in totalPrice = totalPrice = ....
//Used template literals correctly for output.
//Added .toFixed(2) to format the total price to 2 decimal places.
