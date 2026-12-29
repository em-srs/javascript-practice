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

//Objects in javascript

.. 