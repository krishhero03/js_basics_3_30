// const a = () => {
//   console.log("a");
//   const b = () => {
//     console.log("b");
//     const c = () => {
//       console.log("c");
//     };
//     c();
//   };
//   b();
// };
// a();

//callstack

// //! closure

// //* make certain variable private, doesnot pollute global variable

// const parent = () => {
//   let x = "parent";
//   const child = () => {
//     console.log(x);
//   };
//   return child;
// };
// const inner = parent();
// inner();

// const Counter = (initialCount = 5) => {
//   let count = initialCount;
//   const increment = () => {
//     count++;
//   };

//   //! decrement
//   const decrement = () => {
//     count--;
//   };
//   //! getCount
//   const getCount = () => {
//     console.log(count);
//     return count;
//   };
//   return {
//     increment,
//     decrement,
//     getCount,
//   };
// };
// const counter = Counter(); // { count:5}
// const counter1 = Counter(); // { count:0}
// counter.increment();
// counter.increment();
// counter.increment();
// counter.increment(); //4
// counter.decrement(); //3
// counter.getCount(); //3

// //! function factory

// const add = (factor) => {
//   return (num) => {
//     return factor + num;
//   };
// };

// // const add = (f) => (n) => f + n;

// const add5 = add(5);
// console.log(add5(10));

// //* caching
// const sum = () => {
//   let cache = {};
//   return (num) => {
//     if (cache[num.toString()]) {
//       return cache[num];
//     } else {
//       let res = 0;
//       console.log("calculating");
//       for (let i = 0; i < 900000000; i++) {
//         res = num * 1000;
//       }
//       cache[num.toString()] = res;
//       return cache[num.toString()];
//     }
//   };
// };
// const x = sum();
// console.log(x(2));
// console.log(x(2));
// console.log(x(2));
// console.log(x(2));

const Account = (acc_name, initial_amt = 1000) => {
  let name = acc_name;
  let balance = initial_amt;

  return {
    deposit: (amt) => {
      if (amt < 0) {
        console.log("Invalid amuont. Deposit amount must be positive");
        return;
      }
      balance += amt;
      console.log(`Total balance is: ${balance}`);
    },
    withdraw: () => {
      if (amt < 0) {
        console.log("Invalid amuont. Deposit amount must be positive");
        return;
      }
      if (balance - amt < 500) {
        console.log("Insufficient balance.");
        return;
      }
      balance -= amt;
      console.log(`Total balance is: ${balance}`);
    },
    balance_inq: () => {
      console.log(`otal balance is: ${balance}`);
    },
    details: () => {
      console.log({
        name,
        balance,
      });
    },
  };
};

const john = Account("John Doe", 1000);
john.deposit(500);
