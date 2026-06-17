//! array
// let n1==1;
// let n2==2;
//? Array constructor
// const arr=new Array();

//? array literal []

let numbers = [1, 2, 3, 4, 5, 6, 7];

//numbered indexed & start from 0

//? accessing array elements
// arr_name[index]-> returns elements
console.log(numbers[0]);
let first_el = numbers[0];
console.log(first_el);

numbers[1] = 20;

//? adding new element
//! from end
//* arr_name.push(ele)
const res = numbers.push(80, 56, 7, 9);
console.log(res);
console.log(numbers);

//! from start
//* arr_name.unshift(ele)
// numbers.unshift(12);

//! from end
//* arr_name.pop()
//console.log(numbers.pop());

//! from start
//* arr_name.shift()
//console.log(numbers.shift());

//! length
//numbers.push(34);
//numbers.push(340);

//console.log(numbers[numbers.length - 1]);
//console.log(numbers.length); //

//at()
//console.log(numbers.at(0), numbers[0]);
//console.log(numbers.at(-2), numbers[-1]);

//! splice()
//* array_name.slice(start_index,delete_count, ...items)
//console.log(numbers);
//const res = numbers.splice(1, 2);
//console.log(res); //[34,5]

//! search

//* includes(item)
//? returns boolean
//console.log(numbers.includes(45)); // yesko kaam no. include true natra false
//console.log(numbers.includes(5)); //

//* indexOf(ele)
//console.log(numbers.indexOf(5)); //xa vane tesko location xna vane -1
//console.log(numbers.indexOf(45));
//console.log(numbers.lastIndexOf(5));
//console.log(numbers);
