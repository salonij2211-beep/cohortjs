              //  YOUTUBE

//diff blw func declaration and expression hoisting  
  // function declaration
// ab();//it is function declaration yha hoisiting hoti h

//   function ab(){
//     console.log("hey");
//   }

  //function expression
//    val();
//   let val=function (){
//  console.log("hi");
//   }
  //func.js:9 Uncaught ReferenceError: Cannot access 'val' before initialization
 
//   convert these func in to fat errow func
//   let val=(a,b)=>{
//     return a*b;
//   };
// console.log( val(4,2) );
  
  
//   identityfy function the parameter nd argument
// function ab(name1, name2){//parameter
//     console.log(name1+ name2);
// }
//   ab("sal,kal");//argument
  
// function demo(a=0,b=0,c=0) {
//     console.log(a+b+c);
// }
  
//   demo(2,4);
  
// que o/p kya ayega
// function hi(name="pta nhi") {
// console.log("hlw",name);
// }
// hi("saloni");
  //hlw saloni
  
  //what does the operator mean in the function parameter
//   function ab(a,b,c,d,...val){
//     console.log(a,b,c,d,val);
//   }
//   ab(1,3,5,7,2,4,6,8,);
//   o/p 1 3 5 7 (4) [2, 4, 6, 8]
//   or yh rest operator h jo bachi hui value ko array me convert kr deta h
  
  //use rest parameter to accept any number of scores and return the total
//   function getscore(...scores){
//     let total=0;
//     scores.forEach(function(val){
//         total = total+ val;
//     });
//     return total;
//   } 
//     console.log(getscore(10,20,30));
//o/p 60

 
//   fix the func using only return
//   function checkage(age){
//     if(age<18){
//         console.log("to young");
//     }else{
//         console.log("allowed");          
//   }
// }
// checkage(20);
// //  o/p allowed
// checkage(15);
// // o/p to young
  
//   function checkage(age){
//     if(age<18) return "to young";
//     return "allowed";
//   }
//   console.log(checkage(20));
// o/p  allowed
//   console.log(checkage(15));
//  o/p to young
    
//was tha return value of these functions
//   function ab(){
//     return;
//   }
//     console.log(ab());
//   o/p undefined
  
// what does it mean when we say that functions are first-class citizens in js

//  can you assign a function to a variable and then call it? show how 
//  
 //  let a=function(){
//     console.log("hello");
//   }
//     a();
 
//pass a function  into another function and execute it inside
  // function abcd(val){
  // val();
  // }
  // abcd(function(){
  // console.log("function as a parameter");
  // });

 //hof-higher order function-jo function dusre function ko as a parameter le ya fir function ko return krta h
// function ab(){
// return function(){//yh to function return kre
  
// }
// }


// function ss(add){//acccept kr rha h function ko as a parameter
//   add();
// }
// ss(function(){

// })

// conver the above func into a pure function
// let total=0;//yhjo bhar ki value ko na bdle
// function addtotal(num){
//   total= total + num;
// }


// let total=0;
// function addtotal(num){
//   let newtotal=total;//local variable yh jo bhar ki value ko nhi bdlega
//   newtotal= newtotal + num;
// }

//what is a clorsure in js is it created

// functionab(){
//   let val=0;
//   return function(){
//     console.log(val);
//   };
// }

//yh lock kesa krega
// function outer(){
//   let count=0;
//   return function (){
// count++;
// console.log(count);
//   };
// }
// const counter=outer();
// counter();
// counter();

//convert this normal function into an iife function
//(function ab(){
//  console.log("iife function");
//})();

//what will be the o/p here and why
// greet();
// var greet=function (){
//   console.log("hello!");
// };
// //o/p error


//iska o/p kya hoga
// greet();
// function greet(){
//   console.log("hello!");
// };
// //o/p hello!
  
                                        //PRACTICE
//write a BMI calculator
// function bmi(weight, height){
//   return weight/(height*height);
// }
// console.log(bmi(70,1.75).toFixed(2));


// function discountcalculator(discount){
//   return function(price){
//     return price - price*(discount /100);
//   };
// }
// let ten =discountcalculator(10);
// let twenty =discountcalculator(20); 
// console.log(ten(1000));
// console.log(twenty(1000));




            //  DAY36 FUNC
  
  
  
  //function:aapka code turant nhi chlega tab chalega jab ap bologe ki ab chalo
// jab aap bologe ki ab chalo
//  function foodkhao(){
//       console.log("food khaya");
//       console.log("food kb khya");
//       console.log("food kb khaogi");
//       console.log("food jldi khao");
//       console.log("food please jaldi khao");
//  }
//  foodkhao();//function call
//  foodkhao(); jitni bar cll kro utni bar chlega
//  foodkhao();

// function dosomething(){
//       console.log(arguments[0]);//[0]iske ander 012 search krege bahi aye
// }
// dosomething("saloni",21,"salonj2211");

// dusra tarika
// function dosomething(name ,age, email){
//   console.log(name ,age, email);
// }
// dosomething("saloni",21,"salonj2211");


                    // DAY 37 FUNC

// parameter vs argument
// function inf(name,age,email){//parameter
// console.log(name,age,email)
// }
// inf("saloni",21,"salonj2211")//argument

//rest parameter
// function tbl(a,b,c,d,...table){
//   console.log(a,b,c,d,table);
// }
// tbl(1,2,3,4,3,6,9,12,15,18,21,24,27,30);

// hoisting
// console.log(a);
//  var a=10;

//  console.log(b);
//  let b=20;

//function hoisting
// ab();
// function ab(){
//     console.log("hello");
// }
//o/p hello

// fnc();
// var fnc=function sr(){
//   console.log("hi");
// }
// o/p error

//parameter in j.s [required ,destructed,default,rest]
// function alpha(a,b,c){
//   console.log(a,b,c);
// }
// alpha(); //agr apne parameter banaye and apna unme arguument nhi bheje to fir value parameter ki undefined ho jati h
//o/p undefined undefined undefined


//destructed
// function ab({name ,age}){
//   console.log(name ,age);
// }
// ab({name:"saloni", age:21});
// //o/p saloni 21

// function s(obj){
//   console.log(obj);
// }
// s({name:"saloni", age:21});
// //o/p {name: 'saloni', age: 21}

// default parameter
// function ab(a,b,c){
//   console.log(a,b,c);
// }
// ab(1,2);//agr apne parameter banaye and apna unme arguument nhi bheje to fir value parameter ki undefined ho jati h
// //o/p 1 2 undefined

// function ab(a=0,b=0,c=0){
//   console.log(a,b,c);
// }
// ab(1,2);

// argument in J.s[position,defoult,spread]
//
// function ab(a,b,c){
//    console.log(a,b,c);
//  }
//  ab(1,null,2); //koi na koi value deni hi padegi bahi hote h positional argument
// //o/p 1 null 2

// //spread argument
//  function ab(a,b,c){
//     console.log(a,b,c);
//  }
//   let arr=[1,2,3];
//   ab(...arr);//spread operator

// clssic function, nested function,(function within func) ,scope chain in j.s
  // function ab(){//classic function
  //   function cd(){//nested (function func ke ander func)
  //     console.log("cd chalega");
  //   }
  //   cd();
  // }
  // ab();

//scope chain
// let a=10;//jo variable function ke bhar hote h to  func ke bhar kahi bhi use ho skta h yni ki pure me kahi bhi use ho skta h
// function ab(){//jo variable function ke ander hote h to bo pure func ke ander kahi bhi use ho skta h
//   let b=20;
//   function cd(){
//     console.log(b);
//   }
// }
//   ab();

// understanding immediately invoked function expresion (IIFE)
// (function(){

// })();

// more func in J.s [arrow func ,fat arrow, anonymous ,higher order, callback, first class, pure func,impure func]
// //fat arrow
// let fnc=()=>{
// console.log("fat arrow func");
// };
// fnc();

//anonymous  function- esa function jiska koi name nhi hota
// function(){

// }

//hof-higher order function-jo function dusre function ko as a parameter le ya fir function ko return krta h
// function ab{
//   return function(){

//   }
// }

// function abcd(a){//abcd me jo a h wo accept kr rha h function ko as a parameter
// }
// abcd(function(){
// });


//fcf-first class function-jo function ko variable ki trh use ho skte h  ya fir function ko as a parameter pass kr skta h
// function ab(sj,sr){

// }
// ab(function(){

// },2)//yh ap 1,2 likhe slte wha ap function likhe skte


//pure func and impure func
// same input=same output-pure func
// koi side effect n hoga

// let a =12;
// function abcd(val){
//   console.log(val + 2);
// }
// abcd(12);
// abcd(12);
// abcd(12);
// abcd(12);



// // different input=different output-impure func
// // koi side effect ho skta hain

// let a =12;
// function abcd(val){
//   console.log(Math.random()+val);
// }
// abcd(12);
// abcd(12);
// abcd(12);
// abcd(12);
//o/p 12.819665513114948
// 12.68057648089794
// 12.136639638376812

//global scope
// let a=10;//kisi func ke ander na ho
// function ab(){
//   console.log(a);
// }


// //func scope
// function cd(){
//   let b=20;//func scope -jo func ke ander ho use func scope
// }
// console.log(b);

//closure-ek function hai jo return karta hain func but returning func jo h wo parent func ka koi variable use krega

// function ab(){
//   let a=12;
//   return function(){
//     console.log(a);
//   }
// }



                                //  question solve
//1. Write a function `sayHello()` that prints `"Hello JavaScript"`.

// function sayhello(){
//     console.log( "hello j.s");
// }
// sayhello();
// o/p-hello j.s


// 2. Create a function `add(a, b)` that returns their sum and log the result.
// function add(a,b){
//     return a+b;
// }
// let ans=add(12,3);
// console.log(ans);
// o/p ans-15

// 3. Write a function with a default parameter `name = "Guest"` that prints `"Hi <name>"`.
// function abcd(name="guest"){
//     console.log(`hi ${name}`);
// }
// abcd("saloni");
// 4. Use rest parameters to make a function that adds unlimited numbers.

// function prmtr(a,b,c,d,...numbers){
//   console.log(numbers);
// }
// prmtr(1,2,3,4,5,6,7,8,9,10);

// function prmtr(...numbers){
//   let sum=0;
//   numbers.forEach(function(val){
//     sum=sum+val;
//   });
//   console.log(sum);
// }
// prmtr(1,2,3,4,5,6,7,8,9,10);

// function prmtr(...numbers){
//   let sum=0;
//   for(let i=0; i<numbers; i++){
//     sum=sum+nums[i];
//   }
// }
// prmtr(1,2,3,4,5,6,7,8,9,10);

// function ab(...val){
//   let ans=val.reduce(function(accumulator,val){//reduce sare array ke element ko simgle value me convert krti h ya bnati h
//     return accumulator+val;//accumulater ki value 0 hoti h
//   },0);
//   console.log(ans);
// }
// ab(5,10,15,20,25,30,35,40,45,50);
// function parameter(...num){
//   num.forEach(function(val){
//     console.log(val);
//   });
// }
// parameter(1,2,3,4,5,6,7,8,9,10);

// 5. Create an IIFE that prints `"I run instantly!"`.
// (function (){
//   console.log("I run instantly!");
// })();

// 6. Make a nested function where the inner one prints a variable from the outer one.
// nested func- fun ke ander func
// function parent(){
//   let a=10;
//  function child(){
// console.log(a);
//  }
//  child();
// }
// parent();
// 7. Create an array of 5 fruits. Add one at the end and remove one from the beginning.
// let arr=["apple","mango","banana","papaya","grapes"];
// arr.push("orange");
// arr.unshift("amrudh");
// o/p- arr
// (7) ['amrudh', 'apple', 'mango', 'banana', 'papaya', 'grapes', 'orange']
// 8. Use a `for` loop to print all elements of an array.

// let arr=[1,2,3,4,5,6,7,8,9,10];
// for(i=0; i<arr.length; i++){
//   console.log(arr[i]);
// }

// let arr=[1,2,3,4,5,6,7,8,9,10];
// for(i=0; i<10; i++){
//   console.log(arr[i]);
// }


// 9. Create an object `person` with keys `name`, `age`, and `city`, and print each key’s value.
// let obj={
//   name:"saloni",
//   age:21,
//   city:"gwl",
// }
// o/p-obj
// {name: 'saloni', age: 21, city: 'gwl'}

// let obj={
//   name:"saloni",
//   age:21,
//   city:"gwl",
// }
// for(let ab in obj){//ab ek variable h
//   console.log(obj[ab]); // console.log(ab);agr ase abek variable h ise print krayege to name age city print hoga 
// } //console.log(obj[ab]);//print krayege to saloni 21 gwl likha ayega

// 10. Use `setTimeout()` to log `"Time’s up!"` after 2 seconds.
setTimeout(function(){
  console.log("time's up")
},5000);//iska output 5second bd hi show hoga jitna secpnd ka lgao utna 1000mili second me 1second hota h










