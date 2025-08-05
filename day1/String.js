let fruit = ["apple", "banana", "cherry", "mango", "orange"];

let first = fruit[0];
let last = fruit[fruit.length - 1];

console.log(first,last); 
//add grape
fruit.push("grape");

let latest = fruit[fruit.length - 1];
console.log(latest); 

// Print all fruits
for (let i = 0; i < fruit.length; i++) {
    console.log(fruit[i]);
}

// Convert all fruits to uppercase
const FRUIT = fruit.map(f => f.toUpperCase());
for (let i = 0; i < fruit.length; i++) {
    console.log(FRUIT[i]);
}
//update the last elemnt 
fruit[fruit.length-1]="Durian";
for(let i=0;i<fruit.length;i++){
    console.log(fruit[i]);
}
fruit[4]=null;
console.log(fruit);