export {};
1.

let names: Array<string> = ["nasra", "hafsa", "hani"];
names.push(8);  // Type 'number' is not assignable to type 'string'
console.log(names); 
let grades:Array<number>=[1,3,4,5,6];
grades.push("nafisa"); // Type 'string' is not assignable to type 'number'
console.log(grades);
let status: Array<boolean> = [true, false, true];
status.push(15); // Type 'number' is not assignable to type 'boolean'
console.log(status);

2.

let products: string[] = ["Phone", "Laptop"];

products.push(99); // Type 'number' is not assignable to type 'string'
products.push("Tablet");

console.log(products); // [ 'Phone', 'Laptop', 'Tablet' ]

3.
let location: [string, number, number];
location = ['mogadhishu', 20.220, 40.220];
location = [, 20.22,"mogadhishu", 40.22]; //Error: Type 'string' is not assignable to type 'number'.

console.log(location); // [ 'mogadhishu', 20.22, 40.22 ]