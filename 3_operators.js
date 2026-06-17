//! operators

//* arithmetic operators
//? +,-,*,/,%,**
console.log(2 + 12);
let sum = 2 + 12;
let a = 32;
let b = 23;
console.log(a + b); //

console.log(11 / 2);
console.log(11 % 2);
console.log(2 ** 4);

console.log("hello" + " " + "world");

//* assignment
//? =, +=, -=

let c = 10;
let d = 5;

c += 5; //c=c+5;
c_ = d; //5
console.log(c);

//* comparision
//? ==, ===, <, >,<=,>=,!=, !==
//? output -> boolean

//console.log(10 < 10); //false
//console.log(10 <= 10); //true

let x = 10;
let y = "10";

console.log(x == y); //value compare but not type
console.log(x === y); // both compare

//* logical
//? and &&, or ||, not !

console.log(true && true); //
console.log(true && false); //
console.log(true || true); //
console.log(true || false); //
console.log(false || false); //
console.log(!true); //
//

console.log(false && "hello");

let isAdmin = false;
let res = isAdmin && "Admin";
// console.log(res);

x = "abc";
//* typeof
console.log("typeof");
console.log(typeof x === "number");
console.log(typeof x);

//* bitwise
// &, | ~
console.log(2 & 3);

//! unary
// increment ++
let z = 10;
//post
console.log(z++); //

//pre
console.log(++z); //

// decrement  --

//! ternary
//? condition ? exp_1 : exp_2
let age = 18;

console.log(age >= 18 ? "can vote" : "can not vote");

//! type conversion

//todo: type conversion
//? explicit
console.log(Boolean(12));
console.log(Number("12"));
console.log(Number("abc"));
console.log(String(true));

//? parseInt
console.log(parseInt("123.23"));
console.log(parseInt("123rs"));

//* parseFloat
console.log(parseFloat("123.23"));

//? implicit

//todo: type coearcing
console.log(10 + "12");
console.log("10" - 12);
console.log("qbd" - 4);

//todo: truthy and falsy values
//? false, 0, -0,null, undefined, NaN, ''

console.log(Boolean(-0));

///if (10 < 12) {
// console.log("if");
//}

let user = null;
if (!user) {
  throw new Error("user not found");
}
