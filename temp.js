// console.log(show); //undefined or show() is not a function here error
// var show=function(){
//     console.log("hello");
// }
// show(); // can print "hello" but not right now,cause the function is stored inside a variable

// function greet() {
//   return "Hello";
// }

// const a = greet; //stored the function itself
// const b = greet();

// console.log(typeof a);
// console.log(typeof b); //b stored the return value of the function
// console.log(a()); 
// // a();  --> wont print anything cause nothing to log inside the function
// //it has only the return statement
// //--------------------------------------------
// function greet() {
//   console.log("Hello");
// }

// function run(fn) {
//   console.log("Inside run");
//   fn();
// }

// run(greet());
// //----------------------------------
// function runTwice(fn){
//   fn();
//   fn();
// }
// function greet(){
//   console.log("hello");
// }
// runTwice(greet);

//------------------------------------
// function add(a,b){
//   return(a+b);
// }
// function multiply(a,b){
//   return(a*b);
// }
// function calc(a,b,fn){
//   return fn(a,b);
// }
// console.log(calc(4,3,add));
// console.log(calc(4,3,multiply));

// //------------------------------------------
// function createMultiplier(a){
//   return function(x){
//     return x*a;
//   }
// }
// const triply= createMultiplier(3);
// console.log(triply(7));

// //-----------------------------------------------
// function runn(callback){
//     console.log("system running");
//     callback();
// }
// runn(()=>{
//     console.log("CALLBACK CALLED!--> yes, it is running properly!");
// })

///------------------------callback ques----------------
// function outerrr(){
//     let msg="hello";
//     function inner(){
//         console.log(msg);
//     }
//     inner();
// }
// outerrr();


// function bahar(){
//     let count=0;
//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner;
// }
// const county=bahar();
// county();
// county();

//----------------------------------------------------------------
//find the largest number in the array
// let maxi=0;
// function findlargest(arr){
//   for(var i=0;i<arr.length;i++){
//     if(arr[i]>maxi){
//       maxi=arr[i];
//     }
//   }
//   return maxi;
// }

// const nums=[16,51,6,1,651,8,7,89,4,9];
// let largest=findlargest(nums);
// console.log(largest);const nums=[16,51,6,1,651,8,7,89,4,9];


//-------------------------------------------------------------------------------------------

// //reverse the array
// function revArr(arr){
//   let i=0;
//   let j=arr.length-1;
//   while(i<j){
//     [nums[i],nums[j]]=[nums[j],nums[i]];
//   i++;
//   j--;
//   }
//   return arr;
// }

// const nums=[16,51,6,1,651,8,7,89,4,9];
// let res=revArr(nums);
// console.log(res);


// //-------------loops------------------
// //first-->
// for(var i=0;i<3;i++){
//   console.log(i);
// }
// console.log("After: ",i);
// //second-->
// for(let j=0;j<3;j++){
//   console.log(i);
// }
// console.log("After in let: ",j); //throws error here, cause j was not defined in global scope it was only inside the foor loop


//timers with for loops-->
//1. timer with var ==> with some time(3000 or anything) does the same thing even without any expiration time
//this will print 3,3,3 after the outer console cause it will wait till expiry
//and expiration time tak i badh ke 3 ho chuka hoga
for(var i=0;i<3;i++){
  setTimeout(()=>{
    console.log(i)
  },1000);
}
console.log("loop finished  with timer and var");

//2. timer with let==> performs the same thing with or without timer or expiration time
//with let it prints 0,1,2 after the outer console, cause it will wait till expiry,
//even with 0sec expiry time, it is handled after the outer consoles
for(let i=0;i<3;i++){
  setTimeout(()=>{
    console.log(i)
  },1000);
}
console.log("loop finished  with timer and let");

for (let i = 0; i < 3; i++) {
  // Schedules a callback; it runs after the loop finishes
  setTimeout(() => {
    console.log(i);
  }, 0);

  i++; // Changes this iteration's i before the callback reads it
  // The for loop's i++ then advances the next iteration's i
}

// Output: 1, then 3


fns=[]
for(var i=0;i<3;i++){
  fns.push(()=>i);
}
console.log(fns)
//0,1,2,3


const a={m:1}
a.m=2
delete a.m
a.m=3
console.log(a.m);

// for(const i=0;i<3;i++){

// }