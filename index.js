const firstName = "Stacey";
let age = "43";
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
 //  //  Why is it different?

// Did the string "Hello" change, or was a new string created?
// Answer:

// Why does `original` still hold "Hello"? Explain using references.
// Answer:let age=30, when "thirty" is entered typeof comes
// back a string.



