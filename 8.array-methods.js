let cart = {
  items: {
    products: {},
  },
};

//* find ->value,undefined
//* findIndex -> index,-1
//* every -> boolean
//* some -> boolean
//* sort->

const arr = [101, 10, 20, 2, 45, 4, 67, 66];
console.log(arr);
arr.sort((a, b) => {
  return b - a;
  // a.localCompare(b)   // for string
});

//+ve -> swap
//-ve -> no swap
// 0 -> no swap

console.log(arr);

//
const students = [
  {
    name: "Ram",
    marks: [34, 7, 6, 12, 13],
  },
  {
    name: "Joe",
    marks: [50, 52, 56, 52, 53],
  },
  {
    name: "Yo",
    marks: [34, 7, 6, 12, 13],
  },
];

let a = students.map((student) => {
  console.log(student);
  return {
    ...student,
    avg_mark:
      student.marks.reduce((acc, maarks) => {
        return (acc += mark);
      }) / student.marks.length,
  };
});

// const passed = std.filter((std) => std.avg_mark >= 50);
// console.log(passed);

// const calculateAvg =(arr)=>{
//   return{
//     arr.reduce((acc,mark)=>{
//       return (acc+=marks);

//     })/ arr.length
//   }
// }

const result = students
  .map((student) => {
    return {
      ...stdudent,
      avg_mark: calculateAvg(student.marks),
    };
  })
  .filter((std) => std.avg_mark >= 50)
  .map((std) => std.name);

console.log(result);
// const studentss = students.reduce((marks, value) => {
//   return marks;
// });
// console.log(studentss);

// const stud = student.map((stud) => {
//   return stud.marks;
//   if (marks >= 50) {
//     return std.name;
//   } else {
//     return fail;
//   }
// });

console.log(a);
// console.log(stud);

// const stds = mark.filter((marks) => {
//   if (marks >= 50) {
//     return std.name;
//   } else {
//     return fail;
//   }
// });
