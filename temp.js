console.log(show()); //undefined or show() is not a function here error
var show=function(){
    console.log("hello");
}
show(); // can print "hello" but not right now,cause the function is stored inside a variable
