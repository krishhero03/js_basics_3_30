//! Object

//object constructor
const obj = new Object();

//! object literal -> {}
//let user = {
// name:"John",
// email:"john@gmail.com",
//};

// let u=["john,"john@gmail.com];
// let u2=['email','name'];

// let users=[['john','john@gmail.com'],['email','name']]

//let user = {
// name:"John",
//email:"john@gmail.com",
//};

let user = {
  name: "John",
  email: "john@gmail.com",
  address: {
    city: "kathmandu",
    country: "npl",
  },
  hobby: [],
  // key:"123456",
};

console.log(user.address.city);
console.log(user["address"]["city"]);

//! reading properties
//* dot notation .
const name = user.name;
console.log(name);

//* bracket notation []                [this use if there is space in key] arko chai dynamic pass vako bela matlab reference not in obj
console.log(user["email"]);
//!
console.log(user["name"]);

let key = "email";
console.log(user.key); //? user['email'] -> john@gmai.com
console.log(user[key]); //? undefined

key = "name";
console.log(user["key"]); //? user['name'] -> John

//! adding new properties
user.password = "12345";

user["age"] = 27;

console.log(user);

//!
//user.password = "password";

//console.log(user);

//! delete
//delete user.age;
//console.log(user);

// {x:12,y:12}

//let x=12;
//let y=x;
//x=23;

let user2 = user;
user.name = "abc";

let a = {
  a: 1,
  b: 2,
};

let c = {
  d: 1,
  a: 20,
};

//* spread op ...
let b = { ...a, ...c };
let d = [...[12, 3], ...[4, 56]];
console.log(d);
a.c = 3;

console.log(a, b);

//* destructuring
let john = {
  names: "John",
  email: "john@gmail.com",
  password: "12345",
};

let john1 = {
  name: "John Doe",
  email: "john@gmail.com",
  password: "12345",
};

//let name=john.name;
//let email=john.email
let { names, email, password } = john;
let { name: user_name, email: user_email, password: user_pass } = john1;

console.log(names, email, password);
console.log(user_name);

//! rest operator ...
//let { name, email, ...rest } = john1;
//console.log(rest);

console.log(Object.keys(john1));
console.log(Object.values(john1));
console.log(Object.entries(john1));

let entries = [
  ["name", "John"],
  ["email", "john@gmail.com"],
  ["password", "12345"],
];
console.log(Object.fromEntries(entries));
