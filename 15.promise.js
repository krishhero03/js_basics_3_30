//! promise
//* states
//? pending
//? fullfilled
//?  rejected

console.log("start");

const promise = new Promise((resolve, reject) => {
  // async logic

  setTimeout(() => {
    resolve("Success");
  }, 2000);
});

console.log("promise");

console.log("end");
