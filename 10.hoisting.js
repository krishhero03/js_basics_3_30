// //! hoisting

// console.log(x);

// var x = 10;

// console.log(x);

// //* function declaration
// hoist();
// function hoist() {
//   console.log("hoist");
// }

// //* function expression

// fn();

// var fn = function () {
//   console.log("var function");
// };

// //* let

// console.log(y);

// let y = 11;

// //? TDZ : Temporal Dead Zone

// let z=23;

//! memory creation phase
//* memory allocation
// {}

//! execution phase
//{}
//*memory initialization
//* exxecute

console.log(x);
var x = 34; // => memory allocated for x
console.log(x);

hoist(); //

function hoist() {
  console / log(y);
  var y = 12;
  console.log("hoist");
}
hoist();

let z = 45;
console.log(z);
