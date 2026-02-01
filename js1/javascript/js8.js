//functions
/*function greet(name) {
    console.log("welcome to thapa technical js course");
    
}
greet("shivam");
greet("singh");*/

//to declare a fn inside a variable we have to call the variable and its called fn expression
// var result = function  sum(a,b) {
//     console.log(a+b);
    
// };
// result(2,6);
// function sum(a,b) {
//     return a+b;
    
// }
// var result = sum(5,6);
// console.log(result);

//iife

(function sum(a,b) {
     console.log(a+b);
    return a+b;
    
})(4,5);