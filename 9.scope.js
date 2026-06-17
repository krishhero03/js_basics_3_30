//! Scope
//* visibility or accessibility of variables

//? global scope
// let x = 10;
// const y = 34;
// var z = 45;

//? block scope -> {}

if (true) {
  //   let x = 10;
  //   const y = 34;
  //   var z = 45;
  //   console.log(x, y, z);
}
// console.log(z);

//* function scope

// const scope = () => {
//   let x = 10;
//   const y = 34;
//   var z = 45;

//   //   console.log(x, y, z);
// // };
// scope();

// todo
//* lextial scope
const outer = () => {
  // let x = 10;
  const y = 34;
  var z = 45;

  const innerrr = () => {
    let a = "a";
    // x = "x";
    console.log(x);
  };
  inner();
  // console.log(a);
};
// outer();

//* scope chain
if (true) {
  let x = 23;
  if (true) {
    console.log(x);
    x = 50;
    console.log(x);
  }
  console.log(x);
}
