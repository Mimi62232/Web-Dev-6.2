const firstName = "Stacey";
let userAge = "43";
let isStudent = true;
console.log(`My name is ${firstName}, and I am ${age} years old. It is ${isStudent} that I am a student`);

let city = "Chicago";
city = "St.Louis";
console.log("city");

//St.Louis gets logged.
//The string Chicago went into the garbage.
//We used let because those areas will change at 
//some point.


let count = 1;       //output will be 1
count = count + 1;   //output will be 2
count = count + 1;   //output will be 3 
console.log(count);  //final output will be three.


console.log(typeof "hello");     // Prediction: hello
console.log(typeof 100);         // Prediction: 100
console.log(typeof true);        // Prediction: true
console.log(typeof undefined);   // Prediction: undefined
console.log(typeof null);        // Prediction: null


let age = 30;
console.log(typeof age);

age = "thirty";
console.log(typeof age);

// What this illustrates is how Javascript 
// is lax when it comes to coding. Even though
//type of would come back as a number with the
//let greeting = "Hello";
const original = greeting;

greeting = greeting + ", World!";

console.log(greeting);  // "Hello World!"
 console.log(original); // "Hello"
//It shows up different because above
// above const original = greeting, it says
//let greeting = "Hello" 
// Why is it different
// Because we changed the value of greeting.

// Did the string "Hello" change, or was a new string created?
// Answer:Yes it changed we added "World"

// Why does `original` still hold "Hello"? Explain using references.
// Answer: Because we added greeting + original to create greeting (again).


console.log(10 + 3);  // Prediction:
 console.log(10 - 3);  // Prediction:7
 console.log(10 * 3);  // Prediction:30
 console.log(10 / 3);  // Prediction:3.333333
 console.log(10 % 3);    // Prediction: 1 the % act as a remainder placeholder?)
 
 
 console.log(10+5)

 console.log("5" + 5);     // Prediction:  Type:55
 console.log("5" * 2);     // Prediction:  Type:10
 console.log("5" - 2);     // Prediction:  Type:3
 console.log(true + 1);    // Prediction:  Type:2
 console.log("hello" * 2); // Prediction:  Type:Nan

 // When "" and + are used together the numbers come
 //together.

 const isRaining = true;

if (isRaining) {
  console.log("Don't forget your umbrella!");
} else {
  console.log("Enjoy the sunshine!");
}

// Prediction when isRaining = true:
// Prediction when isRaining = false:


const score = 85;

if (score >= 90) {
  console.log("A");
} else if (score >= 85) {
  console.log("B");
} else if (score >= 80) {
  console.log("C");
} else if (score >=75) {
console.log("D")
} else (score >=70) ;{
console.log ("E");
}

// Prediction when score = 95: (console.log("Z")?

const temp = 75;
const isSunny = true;

 if (temp > 70 && isSunny) {
   console.log("Great day for a walk!"); // Logs?Great day for a walk
 }

 if (temp > 90 || isSunny) {
   console.log("At least one is true."); // Logs?At least one is true
}

 if (temp > 90 && isSunny) {
   console.log("Both must be true."); // Logs?Both must be true
 }

//- 0–11 → `"Good morning!"`
//- 12–17 → `"Good afternoon!"`
//- 18–23 → `"Good evening!"`


let hour = 14;

 if (hour >= 0 && hour >= 11) {
   console.log("Good Morning!");
 } else if (hour >=12 && hour >= 17) {
   console.log("Good Afternoon!");
 } else if (hour >=18 && hour >=23) {
   console.log("Good Evening!");
 } else (hour>= 24);{
   console.log("Invalid hour");
 }