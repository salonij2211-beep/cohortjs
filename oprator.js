// operator in JS
// arithmetic operator
// +-*/%**
// 12+25
// 37
// 12-25
// -13
// 12*13
// 156
// 12/13
// 0.9230769230769231
// 12%13
// 12
// 4**4
// 256
// 2**3
// 8

// assignment operator
// = += -= *= /= %=
// equal=value dene me use
//let a=12;
// += value ko particular badhna
//a += 4;
// -= value ko particular gatana
//a -= 4;
// *= value ko particular into krna
//a *= 2;
// /= value ko particular divide
//a /= 2;
// %= value ko particular modular
//a %= 2;

// comparison operation
// == === != !== > < >= <=
// ==not strict compare never use this 12=="12"
// true
// === strict compare alws use this 
// 12==="12"  KYUKI 12NO. HAIN OR EK "12" STRING H

// !=never use this DONO SIDE BARABAR SAME NHI HONI CHAIYE 
// 15!="15"
// false
// !== use this
// 15!=="15"
// true

// >GREATER
// <LESS 
// >=GREATER EQUAL
// <=LESS  EQUAL  

// LOGICAL OPERATORS
// ($$ AND) (|| OR) (! NOT)
// true && true = true
// false && true = false
// true && false= false
// false && false = false
// ex
// username ===exist && password === userpassword
// if(12>13 && 13>11)
// if(false && true){
// }
// o/p:-false

// true ||true = true
// false|| true = true
// true ||false= true
// false|| false = false
// ex
// if(age>18 || govt_certificte)AGR APKI AGE 18 H YA GOVT CRFT MIL JYE TB BHI TRUE H DONO CANDITION TRUE TB OR ACHA H LEKIN APKI AGE 18 TB BHI TRUE H

// ! yh ULTA KRTA H (true ko false or false ko true karta h)
// if(!(12>13)){
//     console.log("hey");
// } YH FALSE THA LEKIN ISME NOT LGA TO TO YH FALSE KO TRUE KREGA ND AGE TURE HUA TO CONSOLE SE PRINT KRA SKTE HAIN
// o/p hey
// if(!(12<13)){
//     console.log("hey");
// }

//  TERNARY OPERATOR
//  condition ? dothis:dothat
// 75>50 ? console.log("hey") : console.log("hellow");
//  o/p hey
// 25>50 ? console.log("hey") : console.log("hellow");
// o/p hellow

// typrof checking operators
// typrof
// instanceof
// KUCH BHI BNAOGE TOP PR LIKHI GYI CHIJO PR ATA H
// let a=[];
// o/p
// a
// []
// a instanceof Array
// true

// let b=[12];
// b
// [12]
// b instanceof Array
// true

// string operator
// + for concatenation
// "saloni"+"sachin"
// o/p
// 'salonisachin'

// spread/rest operator (very imp in modern  JS.)
// spread use hota array and obj me
// rest use hota h technically function me
// SPREAD...
// let arr=[1,2,3,4,5];
// let arr2=arr; AP ISE ASE COPY NAHI KAR SKTE
// let arr2=[...arr];AP ISE ASE COPY KAR SKTE
// rest...
// function abcd(...arg...rest){ arg me a jayegi sari value

// }
// abcd(1,2,3,4,5);

// nulllish coalescing operator
// ?? (fallback only when null/undefined) pehli value null hui to dusri pr (fallback yni ki bad bala hoga)
// 12>13?? console.log("hey");
// false
// null?? console.log("hey");
//  hey

// 15>13?? console.log("hey");
// true
// 15<13?? console.log("hey");
// false


// optional chaining
// ?.(safe access to nested values)YH CHECK KRTA H KI KOI CHIJH KE ANDER VALUE H KYA NN AGR N BHI H TO ARRAR N AYEGA
// let abj={
//     name:{
//         first: "harsh",
//     second:{
//         sf:"singh",
//         sl: "something",
//     },
//     },
// };
//2 let obj={};
// obj?.name?.first; //? ise use kiya esly error n aya

// variable hoisting in JS
// hoisting ka matlab hai ki variable ko banne se pehle bhi use kiya ja skta hai

// console.log(a);
// var a=16;
// o/p undefined
// // hoisting me variable tut jata h
// //declaration top of the file jata hai
// //initialization wahi rehta hai jaha variable tha
// //ab apka variable error nahi deta kyuki wo hmesa use hone se pehle exist kar rha tha
// var a=16;
// var a;
// a=16;

// //hoisting let ke sath work n karti
// console.log(a);
// let a=10;

//predict output of function hoisting
// test();//cll kiya hain function ko
// function test(){
//     console.log("hey");
// }
// o/p hey
// function ko bhi hum use kr skte h use hone se pehle kyuki function bhi hoisted hoti h

//try writing a function expression before initialization and call it
// hello();
// var hello=function(){
//     console.log("hi");
// }

// var hello;
// hello();//function me var se pehle cll n kr skte
// var hello=function(){
//    console.log("hi");
// }
// o/p error ayega kyuki function expression hoisting me n aati

// var hello;
// var hello=function(){
//    console.log("hi");
// }
// hello();
//agr iske bd cll krenge to chalega
//o/p hi

// what gets hoisted?
// what does not get hoisted fully?

// //-understanding codition operator in js- [`if`,`else`],`if-else`,`else-if`,`terbary operator`,`switch]`

//assignment 
//  Basic Operators Arithmetic, Assignment, Increment, Decrement, 
// Comparison, Logical, Bitwise)

// arithmetic
//  a Create two numbers a  10 and b  3.
//  Perform and log: a + b, a - b, a * b, a / b, a % b.
// let a=10;
// let b=3;
// console.log(a+b);
// 13
// console.log(a-b);
// 7
// console.log(a*b);
// 30
// console.log(a/b);
// 3.3333333333333335
//console.log (a%b);
// 1
//  console.log(a ** b);
//  1000

//  b Write: let x  5; x = x  3; Now rewrite the same using +=.
//  Do the same for -=, *=, /=.
// let x=5;
//  x=x+3;
// console.log(x); 8

// let x=5;
// x+=3;
// console.log(x);  8

// let x=5;
// x-=3;
// console.log(x); 2

// let x=5;
// x*=3;
// console.log(x); 15

// let x=5;
// x/=3;
// console.log(x); 1.6666666666666667

// let x=5;
// x%=3;
// console.log(x); 2

//  c. let count  5; Use count++ and log value before and after.
//  Repeat for count–.
// let count=5;
// console.log(count);
// 5
// count++; //value bhad jati h
// console.log(count);
//  6 

//  d. Compare two values: 5 == “5ˮ and 5 === “5ˮ.
//  Observe difference.
//  5=="5"
// true
// 5==="5"
// false




//  e. Check if 10 is greater than 5, less than 20, and equal to 10.
// let x=10;
// if(x>5 && x<20 && x===10){
//     console.log("x is 10")
// }
// 0/p x is 10 //true hoga o/p print ho jyega
// let x=29;
// if(x>5 && x<28 && x===24){
//     console.log("x is 24");
// }
// else{
//     console.log("x is  not 24");
// }
// o/p x is  not 24








//  f. Try logical AND and OR
//  true && false
//  true || false
//  !(true)
//0/p
// true && false
// false
// true || false
// true
// !true
// false






//  g. Predict the result of:
//  (5 > 3 && 10 > 8),
//  (5 > 3 || 10 < 8)
// o/p
// (5 > 3 && 10 > 8)
// true
// (5 > 3 && 10 < 8)
// false


//  h. Bitwise (light intro):
//  Evaluate 5 & 1 and 5 | 1.
//  Write result and your observation (no deep explanation needed now)
// out of sluybus


//Variable Hoisting in JavaScript
//  a Predict output of:
//   console.log(a);
//   var a = 10
// o/p undefined
//  
// 
// b Predict output of:
//   console.log(b);
//   let b = 10
// o/p me error ayega

//  c Predict output of:
//   test();
//   function test() { 
//  console.log("hey"); //function krne se pehle cll kr skte h
//  }
// o/p hey

//  d Try writing a function expression before initialization and call it:
//  hello()
//  var hello = function() { 
// console.log("hi")
// }

// var hello;
// hello();
// hello=function(){
//     console.log("hi");
// }
//  Write what happened and why.

//  e Write one sentence:
//  What gets hoisted?
//  What does not get hoisted fully?