//arrays and objects

//first --> same array hai dono memory ke andr
// const a=[1,3];
// const b=a;

// b[0]=2;
// console.log(a); //ek me change mtlb dono me change
// console.log(b); //so both will print [2,3] in their outputs

// //second-->separate copy--> by using the spread [...arr] operator
// const a=[1,2,3];
// const b=[...a]; //this is a new separate of a array in the memory
// //both points to different memory locations

// b.push(4);
// console.log(a);
// console.log(b);


// //third- reassigning variables
// let arr=[1,2,3];
// let brr=arr;

// arr=[5,6,7]; // it now reassigns the arr to a new array in the memory
// //therefor, it doesn't affect the original memory location of b
// console.log(arr); //prints the new array 
// console.log(brr); //prints the original array which was assigned to it at first

//fourth-->comparing arrays
const a=[1,2,3];
const b=[1,2,3];
const c=a;

console.log(a===b); // here both a and b arrays are two differemt arrays in the memory location
console.log(a===c);// both points to the same memory location 

