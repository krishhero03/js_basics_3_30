//* for of
// array, strings
//let numbers = [4, 3, 5, 6];
//for (let i = 0; i < numbers.length; i++) {
//console.log(numbers[i]);
//}
//for (x in numbers) {
//console.log(x);
//}

//for (x of numbers) {
//console.log(x);
//}

//for (value of "hello") {
//console.log(value);
//}

//*for in
//? object

//let user = {
//name: "Ram", //name,email,pass vnya key
//email: "ram@gamil.com",
//pass: "123456",
//};

//for (x in user) {
//console.log(x, user[x]);
//}

//for (x of user) {
//console.log(x);
//}

//! functions
// block of code, must be declarative, must do specific tasks only one tasks, use if to declare any logic
// {}

//* function declaration
// function function_name() {
//   //body
//   console.log("hello");
// }

// //* function invocation / call
// function_name();

// function greet() {
//   console.log("hello world");
// }
// greet();
// greet();
// greet();
// greet();
// greet();
// greet();
// greet();

//x -> f(x) ->y

//* function with inputs
//! parameter & argument
// function greet(user, age) {
//   console.log("hello", user, age);
// }
// greet("Ram", 26); //ram
// greet(26, "John"); //john

//* default parameter
// function greet(user = "Guest") {
//   console.log("hello", user);
// }
// greet("John"); //john
// greet();

//add()
// function add(num1 = 0, num2 = 0) {
//   console.log("sum", num1 + num2);
// }
// add(2, 1);
// add();

//* with return type
// function add(num1 = 0, num2 = 0) {
//console.log("sum", num1 + num2);
//   let sum= num1+num2;
//   return sum;
//   return num1 + num2;
// }
// let result = add(2, 1);
// console.log(result);
// let res = add(4, 5);
// console.log(res);

//multiply
// function multiply(a = 0, b = 0) {
//   return a * b;
// }
// let results = multiply(5, 3);
// console.log(results);
// let resultss = multiply(9, 2);
// console.log(resultss);

//* function expression
// let x = 40;
// const multiply = function (a = 1, b = 1) {
//   return a * b;
// };
// console.log(multiply(12, 4));

//todo: arrow function,callback function,hof

//* callback function

// const parent =(callback) => {
//   console.log(callback);
//   console.log("parent");
//   callback(12); //
// };

// const child =(a) => {
//   console.log("child",a);
//   //console.log(a);
//   //callback(12); //
// };

// parent(child); //
// parent(a)=>{
//   console.log("child 1",a);
// };

//! higher order function

const outer = () => {
  console.log("outer");
  const inner = () => {
    console.log("inner");
  };
  // inner()
  return inner;
}; //
const y = outer();
y();
console.log(y);

//! IIFE
(() => {
  console.log("IIFE");
})();

//todo: array methods
