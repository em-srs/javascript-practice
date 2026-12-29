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

