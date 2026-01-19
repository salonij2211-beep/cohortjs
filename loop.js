// Loop & Condition in JS
// Conditionals

//if else
// let a=12;
// if(a>10){
//     console.log("hey");
// }
// else{
//     console.log("bye");
// }

// o/p hey // kyuki yh true h
// let a=12;
// if(a>14){
//     console.log("hey");
// }
// else{
//     console.log("bye");
// }
// o/p bye

// truthy and falsy--0 "" false nan null undefined document.all
// kuch bhi dikha-true
// if(10){
// console.log("hey");
// }
// else{
//     console.log("bye");
// }
// o/p-hey

// if(NaN){//false- 0 "" nan null undefined document
// console.log("hey");
// }
// else{
//     console.log("bye");
// }
// o/p-bye

// if(12>13){
// console.log("if chlega");
// }
// else if(13>14){
// console.log("else if chlega");
// }
// else if(15>16){
// console.log("else if  2chlega");
// }
// else{
// console.log("else chlega");
// }
// o/p- else chlega


// condition ? true:false
// 10>13 ? console.log("true") : console.log("false");
// o/p-false
// 13>8? console.log("true") : console.log("false");
// o/p-true

// switch case
// switch(3){
//     case 1:
//         console.log("saloni");
//          case 2:
//         console.log(" j saloni ");
//          case 3:
//         console.log("saloni s");
//          case 4:
//         console.log("saloni j");
//         default:
//             console.log("default case");
// }

// switch(1){
//     case 1:
//         console.log("sal");
//          break
//          case 2:
//         console.log("saloni jain");
//          break
//          case 3:
//         console.log("oni s");
        
//          case 4:
//         console.log("oni j");
       
//         default:
//             console.log("default case");
// }
             

                //  start loop

// loops =  straightforword loops repeat karna

// loop ke use cases main do prakar
//  1 3 5 7 9 11 13 15 17 19
//  0 1 1 2 3 5 8 13 21 34..

//  straightforword loops- naa hi value badalti h na hi printing badalti h
//  dynamic loop- value badalti h or printing badalti h

//for loop //for(Start; end; change)

// console.log("sjain");
// console.log("sjain");
// console.log("sjain");
// console.log("sjain");
// for(let i=1; i<6; i++){
//     console.log("saloni");
// }
// console.log("sjain");
// console.log("sjain");
// console.log("sjain");
// console.log("sjain");

//1-50 jab koi ek hi chij ko kitni bar print honi hai isse koi frk n pdta ki tumhara loop ki i ki value jha se suru hi rhai h
// for(let i=50; i<100; i++ ){
//     console.log("mr");
// }
 
// // 11 12 13 14 15 
// for(let i=11; i<16; i++){
// console.log(i);
// }
// for(let i=191; i<211; i++){
// console.log(i);
// }
// for(let i=11; i>2; i--){
//      console.log(i);
// }

// for(let i=12; i>0; i--){
//     if(i===3||i===6){}//3 or 6 print  n hogr
//    else  console.log(i);
// }


                         // Level-1 pure beginner practice
//   1.prime number from 1 to 10    
//   for(let i=1; i<11; i++){
//      console.log(i);
//   }                 
  
  //2. print only evem numbers from 1 t0 20
//   for(let i=1; i<=21; i++){
//      if(i%2 ===0){
//           console.log(i);
//      }   
//   }

// for(let i=2; i<=21; i+=2){
//      console.log(i);
//   }

//   for(let i=1; i<=21; i+=2){
//      console.log(i);
//   }
//   for(let i=10; i>0; i--){
//      console.log(i);
//   }
// for(let i=1; i<6; i++){
//      console.log("YES");
//   }

// for(let i=1; i<=11; i++){
//      if(i%2 ===0)
//           console.log(`${i}-even`);  
//      else console.log(`${i}-odd`)
//   }

//6 ask user for a number an say if its positive or negative use prompt() and a  conditional
// prompt se kuch bhi mangoge to socho kya wo number hai aour hai to convert karna pgeda (parseInt, + ,number ka use kar skte h)
// let num = + prompt("number  btao");
// if(num===12){
//      console.log("it is 12");
//     } else{
//           console.log("it is not 12");
//      }

// let num=prompt("no.");
// num=parseInt(num);
// console.log( typeof num);

// let num= prompt("no.");
// num=number(num);
// console.log( typeof num);
//search kiya 12
//o/p number

// let num=+prompt("no.");
// if(num>=0){
//      console.log("positive");
// }
// else{
//       console.log("negative");
// }
// o/p 12 Positive
// -12 negative

//7 ask user age and check if eligible to vote if age>=18-"eligible",else-"not eligible"
// let age=prompt("age")
// if(age>=18){
//      console.log("eligible");
// }else{
// console.log(" not eligible");
// }

// let age=prompt("age");
// if(age===null){
//      console.error("you cancelled it");

// }else{
//      if(age.trim()===""){
//           console.error("write correctly");
//      }else{
//           age= Number(age.trim());
//           if(isNaN(age)){
//                console.error("bhai please no dedo,,");
//           }else{
//                console.log("confirm yh no.h");
//           }

//      }
// }

// youtube p
// true+false
// 1
// 4+"100"
// '4100'
// !!12
// true
// !!0
// false
// !1
// false
// null+1
// 1



// 7. Ask user’s age and check if eligible to vote
// If age >= 18 → “Eligible”, else → “Not eligible”
// let age=+prompt("your age");
// if (age>=18){
//   console.log("Eligible");
//   }
//   else{
//      console.log(" not Eligible");
//   }

// let age=prompt("your age");
// if(age==null){
//   console.error("you cencelled it.");
// }else{
//   if(age.trim()===""){
//      console.error("please write something....");
//   }
//   else{
//     Number(age);
//     if(isNaN(age)){
//       console.error("please enter a no.");
//     }else{
//       if (age>=18){
//   console.log("Eligible");
//   }
//   else{
//      console.log(" not Eligible");
//   }
//     }
//   }
// }


// 8. Print multiplication table of 5
// Use loop to print 5 × 1 to 5 × 10.
// for(let i=1; i<=51; i++){
//   if(i%5===0){
//     console.log(i);
//   }
// }

// for(let i=1; i<11; i++){
//   console.log(`5x ${i}=${5*i}`);
// }







// 9. Count how many numbers between 1 and 15 are greater than 8
// Loop and count conditionally.
// let count=0;

// for(let i=1; i<15; i++){
//   if(i>8){
//     ++count;//count mtlb 8 ke bd kitni bar count ho rha h
//     console.log(i);
//   }
// }
// console.log(`total count is ${count}`);





// 10. Ask user for password and print access status
// Hardcoded correct password. Compare with user input.
// let password="salonij";
//  let userpass=prompt("enter password");
//  if(userpass===null){
//   console.error("you cancelled it")
//  }else{
//   if(userpass===password){
//     console.log("matched");
//   }else{
//      console.log(" not matched");
//   }
//  }

// Level 2 – Slightly Tougher but Logical

// 11. Allow only 3 attempts to enter correct password
// If user gets it right early, stop. If not → “Account locked”

// let attempts=0;
// let pass="salonij";
// let password=prompt("enter password");
// attempts++;
// while(password!==pass){
//   if(attempts===3){
//     console.error("Account locked");
//     break;
//   }
//   password=prompt("enter password again");
//   attempts++;
// }

// let attempts=0;
// let sahipass="salonij";
// let usrpassword=prompt("enter password");
// attempts++;
// while(attempt<3 && sahipass !== usrpassword) {
//   usrpassword=prompt("enter password ");
//   attempts++;
// }
//   if(attempts===3 && sahipass !== usrpassword){
//     console.error("Account locked");
//   } else {
//     console.log("done");
//   }
  
// 12. Ask user for words until they type “stop”. Count how many times they typed “yes”
// Loop until "stop" is typed. Count "yes".
// let word=prompt("word bolo");
// let count=0;
// while(word !=="stop"){
//   if(word==="yes")count++;
//   word=prompt("word bolo");
// }
// console.log(`tatal time yes count : ${count}`);
// o/p tatal time yes count : 5

// 13. Print numbers divisible by 7 from 1 to 50
// Use modulo % and loop.
//  for( let i=1; i<51; i++){
//   if(i%7===0){
//     console.log(i);
//   }
//  }
// 14. Sum of all odd numbers from 1 to 30
// Add only odd numbers. Print final sum.

// for(let i=1; i<31; i++){
//   if(i%2===1){
//     console.log(i);
//     }
   
//   }
// sum=0;
//   for(let i=1; i<31; i++){
//   if(i%2 !==0){
//     sum=sum+i;
//     } 
//   }
//   console.log(sum);
// o/p 225

// 15. Keep asking number until user enters an even number
// Use while loop. Stop only if input is even.
// let num=+prompt("enter no.");//prompt me number string me aata h isliye prompt ke sath + lgaya
// num=+num;
// while(num%2 !==0){
//   num=+prompt("enter no. again");
//   num=+num;
// }

// 16. Print numbers between two user inputs
// Input start and end using prompt() → print all between.
// let start=+prompt("start no.");
// let end= +prompt("end no.");
// if(start>end){
//   console.error("invalid range");//agr start end se bda h to invalid range
// }
// for(let i=start; i<=end; i++){
//   console.log(i);
// }
// 17. Print only first 3 odd numbers from 1 to 20
// Use loop. Stop with break after 3 odd prints.
// let count=0;
// for(let i=1; i<=20; i++){
//   if(count===3)
//     break;
  
//   if(i%2==1){
//     console.log(i);
//     count++;
//   }
// }
// 18. Ask user 5 numbers. Count how many are positive
// Use loop + condition + counter.
// let count=0;
// for(let i=1; i<6; i++){
//   let num=+prompt("enter no.");  
//   if(num>0)count++;
// }
// console.log(count);

// console.log(`total positive no. is ${count}`);
// o/p total positive no. is 3

// 19. ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”

// let balance=1000;
// let amount=+prompt("amount btao");
// if(amount<=balance){
//   balance=balance-amount;
//   // balance-=amount;
// }
// else{
//   console.log("Insufficient balance");
// }
// let balance=1000;
// let flag=false;
// let counter = 0;
// while (balance > 0 && counter !== 3){
//   let withdraw = +prompt("kitna paisa withdraw amount krna");
//   counter++;
//   if(withdraw <= balance) balance -= withdraw;
//   else{
//     flag=true;
//     break;
//   } 
// }
// if(flag === true){
//   console.log("Insufficient balance");
// }
// console.log(`  balance: ${balance}`);



                  // CSSConditionRule in js



// do.while in js
// do ek bar hi chlta h fir condition check krta h
// while pehle condition check krta h fir chlta h
// let i=1;
// do{
//   console.log(i);
//   i++;
// }while(i<=15);

// let i=1;
// do{console.log(i);
// i++;
// }
// while(i<10);

//  recursion in js:recursion mtlb function apne aap ko call krta h
// function hlw(){
//   console.log("hello");
//   hlw();
// }
// hlw();

// function abcd(n){
//   if(n===0)return;
//   console.log(n);
//   abcd(n-1);
// }
// abcd(5);
// o/p 5 4 3 2 1

// loop control statements-[`break`, `continue`]
// break loop ko kbhi bhi rok skte h
// continue loop ko skip krke agle iteration pe le jata h yni ki age age bhada deta


// for(let i=1; i<=10; i++){
//      if(i===5){
//           break;//5 pr loop ruk jaega
//      }
//       console.log(i);
// }
// o/p 1234
// for(let i=1; i<=10; i++){
//      if(i===5)continue;//5 ko skip krke age badh jaega
//       console.log(i);
// }
//o/p 1234678910

// function:aapka code turant nhi chlega tab chalega jab ap bologe ki ab chalo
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




//  for(let i=1; i<=21; i++){
//      if(i%2 ===0){
//           console.log(i);
//      }   
//   }


