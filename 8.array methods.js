//! array methods
//* push,pop,shift,unshift,splite,indexoff,includes ..

let numbers = [2, 4, 5, 6, 7];
//let double = [];

//? forEach
// arr.forEach(callBack)

const callback = (value, index, arr) => {
  console.log(value, index, arr);
  arr[index] = arr[index] = 2;
};

// numbers.forEach(i,v) => {
//     console.log(v,i);
// };

//const res = numbers.forEach(callback);
//console.log(res);
//console.log(numbers);
//console.log(double);

//* map x=> y
// returns new array
//arr.map(callback)

// const double = numbers.map(num)=> {
//     return num =2;
// return 'x';
// };
const double = numbers.map((num) => (num = 2));

// console.log(numbers);
// console.log(double);

// const users = [
//   {
//     name: "Ram",
//     email: "ram@gmail.com",
//   },
//   {
//     name: "John",
//     email: "john@gmail.com",
//   },
//   {
//     name: "Joe",
//     email: "joe@gmail.com",
//   },
// ];

// // const userss = users.map((users) => {
// //   return users;
// // });
// // console.log(users);

// const user = users.map((user) => {
//   return user.name;
// });

// console.log(user);

// const userko = users.map((userko) => {
//   return userko.email;
// });

// console.log(userko);

//? fillter
// arr.filter(callback)

// const even = numbers.filter((num, i) => {
//   if (num % 2 == 0) {
//     return true;
//   } else {
//     return false;
//   }
// });

const even = numbers.filter((num, i) => num % 2 == 0);
const odd = numbers.filter((num, i) => num % 2 != 0);

// console.log(even);
// console.log(odd);
// console.log(numbers.fillter(num,i)=>num>=10);

//* reduce

//[2,4,5,6,7]=> sum

const sum = numbers.reduce((acc, value) => {
  return (acc += value);
}, 0);

console.log(sum);
console.log(numbers);

//todo
// let cart={
//   users: 1,
//   items: 1
//   {
//     product : {
//       id: 1,
//       price: 1000,
//     },
//     quantity: 10,
//   },
//   {
//     product:{
//       id: 2,
//       price:500,
//     },
//     quantity:4,
//   },
// }

//* find
//* findIndex
//* every
//* some
//* sort
