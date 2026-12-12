// Exercise 1: Declare variables with explicit types
let productName: string;
let price: number;
let discountAvailable: boolean;

// productName = 4;            // Type 'number' is not assignable to type 'string'
// price = true;               // Type 'boolean' is not assignable to type 'number'
// discountAvailable = "true"; // Type 'string' is not assignable to type 'boolean'

productName = "Laptop";
price = 29.99;
discountAvailable = true;

console.log("Product Name:", productName);
console.log("Price:", price);
console.log("Discount Available:", discountAvailable);

function getDiscount(price: number, discount: number): number {
  return price - price * discount;
}
console.log(getDiscount(500, 0.5)); // Returns 250

// Risky version

// function printLength(x: any) {
//   console.log(x.length);
// }
// printLength("Hello"); // 5
// printLength(123);     // undefined

// Safe version
function printLength(x: unknown): void {
  if (typeof x === "string") {
    console.log(x.length);
  } else {
    console.log("Not a string:", x);
  }
}

printLength("Hello"); // 5
printLength(123);     // Not a string: 123 
