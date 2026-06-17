//! this -> object
//!

console.log(this);

function a() {
  console.log(this);
}

// a(); //* global object

// let user = {
//   name: "John doe",
//   email: "j@gmail.com",
//   getName: function () {
//     // console.log(this.name);
//     console.log(user.name);
//   },
// };
// user.getName();

// let user = {
//   name: "John doe",
//   email: "j@gmail.com",
//   getName: function () {
//     console.log(this.name);
//     // console.log(user.name);
//   },
// };
// user.getName();

// const fn = user.getName;
// fn();

// let user = {
//   name: "John doe",
//   email: "j@gmail.com",
//   getName: () => {
//     console.log(this);
//     // console.log(user.name);
//   },
// };

// let user = {
//   name: "John doe",
//   email: "j@gmail.com",
//   getName: function () {
//     const a = () => {
//       console.log(this.name);
//     };
//     // console.log(user.name);
//     a();
//   },
// };

// user.getName();

class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  getName() {
    return this.name;
  }
}

// const u = new User("john", "j@gmail.com");
// console.log(u.getName());

//! function object
// function introduce() {
//     console.log("Hello", this.name);
// }
// // console.log(introduce.name);
// // console.log(introduce)
// introduce();

//! call,apply & bind

let user = {
  name: "John doe",
  email: "j@gmail.com",
};

let user1 = {
  name: "John doe",
  email: "j@gmail.com",
};

function introduce(age, email) {
  console.log("Hello", this.name, age, email);
}

// introduce.call(user, 12, "email");

// introduce.apply(user1, [26, "email"]);

//? bind
// const fn = introduce.bind(user,27,"abc@gmail.com");
// fn();
