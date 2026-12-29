let name="Sunny";
const age=21; // const can neither be reassigned nor redeclared
console.log(name,age);

var a=100;
let b=2;
{
    var a=10;
    let b=20;
    console.log(a,b);
}
console.log(a,b);
a=111;
console.log(a,b);
b=23;
console.log(a,b);
// age=22;
// console.log(name,age);
console.log("------------------------------------------------------------------------------")
//Objects in javascript
let StudentInfo={
    name:"Sunny",
    branch:"CSE",
    job:"intern"
};
console.log(Object);

let Student= new Object(); //creating an object via the Object constructor
//now we assign the properties of the objects
Student.name="Amit",
Student.branch="IT",
Student.job="full stack dev";
console.log(Student);


//accessing each object's properties
console.log("Sunny's branch is: ",StudentInfo.branch);
console.log("Amit's job is: ",Student.job);
Student.age=21;
console.log("Amit's age was added later in the Student property : ",Student.age);

//deleting or removing a property
delete Student.branch;
console.log("After deletion of one property from Student: ",Student);
let p={
    a:1,
    f(){  console.log(this.a);  },
    x: ()=>{
        console.log(this.a);}
};
p.f();
// console.log("for the f* function ",p.f());
console.log("now x:-->");
p.x();

console.log("closures-->");
function Createcounter(){
    let count=0;
    return function(){
        count++;
        console.log(count);
    };
}
let counter=Createcounter(); 
//when js reaches the above line, it calls createCounter() first
//and, whatever it return is then stored in counter variable
//it return count=0 along with its lexical scope and the whole function inside it.
//now pass on to the next line
counter(); //Since the returned function was stored in the counter variable
//then when we call the count()--> that returned function executes
//when executing, it calles crateCounter again and uses the same count=0
//and prints 1
counter();//prints 2
counter();//prints 3

//this keeps getting access to the outer functions count variable even when outer function has stopped its execution

//-----------------------------------------
function outer(){
    let x=10;
    return function(){
        console.log(x);
    };
}
let show=outer();
show();

//----------
function outer() {
    let x=10;
    function show(){
        console.log(x);
    }
    x=20;
    return show;
}
let ff=outer();
ff();
//----------
console.log("ques 3");
function createCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

let a = createCounter();
let bb = createCounter();

a();
a();
bb();
a();

//------
function outer(){
  let x=5;
  return function(){
    x+=2;
    return x;
  };
}
let ff2=outer();
console.log(ff2());
console.log(ff2());


//-------------------------------------------------

console.log(typeof 10);
console.log(typeof undefined);
console.log(typeof null); //tricky--> this is a js historical bug

//a variable can hold different data types at different times of usage
let val=10;
console.log(typeof val, val);
val="10";
console.log(typeof val, val);

let resultVal=Number(val);
console.log("After type conversion: ", typeof resultVal,val)


//type co-ercion
console.log("but in case of addition it concatenates the number with the string and prints it as a whole string","5"+2);
console.log("due to type coercion it converts the string into number automatically, so difference takes place: ","5"-2);

//--------------------------------
let x='50';
x=Number(x);
x=x+10;
console.log(x);
//-------------------------------------

//strict and loosy inqueality
// 1
console.log(10 == "10");
console.log(10 === "10");

//--
// 2
console.log(0 == false); //here we checked its value only, and in logics false is equivalent to 0
console.log(0 === false); //number and booleans are two different types
//---
// 3
console.log(null == undefined);
console.log(null === undefined);

//-----
// 4
console.log("" == 0);
console.log("" === 0);//string and number are different types
//----
// 5: Think carefully!
console.log(1 == true);
console.log(2 == true);// FALSE cause here it compares 2 with 1 and 2 is not euqal to 1
//but
console.log("boolean");
console.log(Boolean(2)); //true

//---------------------------------
//------------
//truthy and falsy values

//these are the falsy values--.
// false, 0, "", null, undefined, Nan
if(0){ // since 0 is a falsy value--> if condition is false--> so the else block will run
    console.log("yes it was zero");
}
else{
    console.log("No it was not zero");
}

if([]){// an empty array is NOT falsy, so it is Truthy--> so it will run.
    console.log("empty array CCCC");
}


//----------------------------------------------------
//functions
//-----------
function add(a,b){
    return a+b;
}

let result=add(2,3);
console.log(result);

//three ways to declare a function
//1. function declaration
function display(){
    console.log("hey brother");
}
//2. function expression
const display2=function(){
    console.log("hey sister");
}

//3. Arrow function
const display3=()=>{
    console.log("hey friend");
}
//-----------------------

function show(){
    console.log(10);
}
let res=show();
console.log(res);
//------------------------------
function multiply(a, b) {
  return a * b;
}

console.log(multiply(3, 4));
console.log(multiply(3)); //Nan--> Not a number

//------------------------------------
function add(a,b){
    console.log("inside the function");
    return(a+b);
    console.log("wont be printed");// code after the return statement will never be executed
}
let resultt=add(2,3);// add runs and prints "Inside function" and stores its return value inside result
console.log(resultt); // prints 5
// //----------------------------------------
let count=0;
function greet(){
    console.log("hello",count++);
    console.log(count);
}
greet();
greet();
greet();
greet();


//-------
let arr=[1,2,45,5,6,2,84,5,5,8,66,5,2,22,8,5,7,8,5,4];
const EvenArr=(arr,n)=>{
    for(let i=0;i<arr.length;i++){
    if(arr[i] % 2===0){
        console.log(arr[i]," ");
    }
    };
}
let nn=arr.length;
EvenArr(arr,nn);

//------------------------------------------------------------------------------------












