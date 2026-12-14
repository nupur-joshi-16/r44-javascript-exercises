// Exercise 10
// Calculate Bill with Discount
// Write a JavaScript program to calculate the final bill after applying a discount.

// Use these values:
// Product Name: Laptop
// Original Price: ₹50,000
// Discount: 10%

// Expected output:

// Product Bill
// ------------
// Product: Laptop
// Original Price: ₹50000
// Discount: 10%
// Discount Amount: ₹5000
// Final Price: ₹45000

let productName = "Laptop";
let price = 50000;
// price = 73633.75;
// price = 33333.33
let rupeesToPaisa = price * 100;
let discount = 10;
let discountedAmount = (rupeesToPaisa / discount)/100;
let finalPrice = rupeesToPaisa / 100 - discountedAmount;


console.log(`
Product Bill
------------
Product: ${productName}
Original Price: ₹${price}
Discount: ${discount}%
Discount Amount: ₹${discountedAmount.toFixed(2)}
Final Price: ₹${finalPrice.toFixed(2)}
`)