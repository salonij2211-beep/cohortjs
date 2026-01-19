// crete ,access,modify arrays in javascript
//ase bhi array create kar skte h
// let arr=[10,20,30,40,50];//access karna
// o/p-arr[3] likho yh 
// 40
// arr[5]
// undefined

// let arr=[2,3,5,7,9];
// console.log(arr[3]);
// o/p 7

//let arr =new Araay(); //yeh bhi array create krne ka tarika h

// let arr=[1,2,3,4,5];
// arr[4]=48;//modify krne ka tarika

// o/p-arr
// (5) [1, 2, 3, 4, 48]

//push
// let arr=[3,6,9,12,15];
// arr.push();//array ke end me element add krne k liye push use krte h
// //o/p-arr
// (6) [3, 6, 9, 12, 15, 18]

//pop
// let arr=[2,4,6,8,10];
// arr.pop();
// o/p-arr
// (4) [2, 4, 6, 8]

//shift
// let arr =[1,3,5,7,9];//suru  ki value ko htata  hain
// arr.shift();
// o/p-arr
// (4) [3, 5, 7, 9]

//unshift
// let arr =[1,3,5,7,9];//suru  ki value ko add karta  hain
// arr.unshift(0);
//  arr
// (4) [0,1,3, 5, 7, 9]

//indexof
//let arr=[5,7,4,9,8];
// arr.indexOf(8);
//o/p-4

// let arr=[5,8,7,4,9,];
// let [a,b]=arr;
// o/p-a=5 b=8

// let arr=[34,23,7,11,9];
// let[,b , ,d]=arr;
//o/p-b=23 d=11

//splice
// let arr=[6,12,1,8,24,30];
// arr.splice(3,2);//khi se koi bhi value hta skte ho

// o/p-arr
// (5) [6, 12, 1,30]

//slice
// let arr=[1,2,3,4,5,6,7,8];
// let newarr=arr.slice(2,7);//yh apke arrr ko change nhi karta h apko return copy karta hain
// o/p-newarr
// (5) [3, 4, 5, 6, 7]

// reverse
// let arr=[5,6,7,8,9,10];
// arr.reverse();//valu ko reverse karta hain
// arr
// (6) [10, 9, 8, 7, 6, 5]

// sort
// let arr=[23,75,36,58,93];
//  let ss=arr.sort(function(x,y){
//          return x-y;     
//  });
//ss
// (5) [23, 36, 58, 75, 93]//ascending order

//  let arr=[10,20,30,40,50,60];
//  let sj=arr.sort(function(x,y){
//     return y-x;     
// });
// sj
// (6) [60, 50, 40, 30, 20, 10]//descending order

//forEach method ka use krke hum array ke har element pr koi function apply kr skte h

// let arr=[56,83,65,32,46];
// arr.forEach(function(val){
//     console.log(val);
// })

// let arr=[38,48,58,68,78,88,98];
// arr.forEach(function(val){
//     console.log(val+2);
// });
// o/p-40,50,60,70,80,90,100

//map method ka use krke hum array ke har element pr koi function apply kr skte h aur naya array return krta h
// let arr =[5,56,3,10,26,35];
//  let ss=arr.map(function(val){
//     return val;
// });
// o/p-ss
// (6) [12, 12, 12, 12, 12, 12]

// let arr =[5,56,3,10,26,35];
//  let ss=arr.map(function(val){
//     return val*2;
// });
// o/p-ss
// (6) [10, 112, 6, 20, 52, 70]

// let arr=[23,4,18,2,20,15];
// let sj=arr.map(function(val){
//    if(val>10) return val;
// });
// o/p-sj
// sj
// (6) [23, undefined, 18, undefined, 20, 15]

//filter- method ka use krke hum array ke har element pr koi function apply kr skte h aur naya array return krta h jisme wohi value hogi jo condition ko satisfy krti h
// let arr=[12,5,8,20,15,3,30];
// let ss=arr.filter(function(val){
//     if(val>10) return true;
// });
// //o/p-ss
// // ss
// (4) [12, 20, 15, 30]

// let arr=[12,5,8,20,15,3,30];
// let ss=arr.filter(function(val){
//     return true;
// })
//o/p-[12,5,8,20,15,3,30]

// let arr=[12,5,8,20,15,3,30];
// let ss=arr.filter(function(val){
//     return false;
// })
// o/p-[]

//spread operator-
// let arr=[9,4,7,2,6];
// let arr2=[...arr];
// o/p-arr2
// (5) [9, 4, 7, 2, 6]

//reduce- method ka use krke hum array ke sare element pr koi function apply kr skte h aur single value return krta h
// let arr=[5,10,15,20,25,30,35,];
// let sj=arr.reduce(function(accumulator,val){
//     return accumulator+val;
// },0);
//o/p-sj
//sj
// 140

//find-
// let arr=[1,2,4,6,1,8,10];
//  let ss =arr.find(function(val){
//     return val===1;
// });
//o/p-ss
//ss
//1

// let arr=[
//     {id:2,key:4},
//     {id:3,key:3},
//     {id:5,key:10}
// ];
// let ss=arr.find(function(val){
//     return val.key===3;
// });
// o/p ss
// ss
// {id: 3, key: 3}

//some- method ka use krke hum array ke har element pr koi function apply kr skte h aur true ya false return krta h
// let arr=[66,75,82,95];
// let sj=arr.some(function(val){
//     return val>90;
// })
// o/p-sj
// //sj
// //true

// let arr=[66,75,82,95];
// let sj=arr.some(function(val){
//     return val<33;
// });
// o/p-sj
//sj
//false

// every- method ka use krke hum array ke har element pr koi function apply kr skte h aur true ya false return krta
//  let arr=[35,45,72,33,66];
//  let ab=arr.every(function(val){
//     return val>30;
//  });
// o/p-ab
// ab
// true

                               // day38 array
//iterating over arrays using-[`for loop` ,`forEach`]                               
// let arr=[1,2,3,4,5,6,7,8,8,10];
// for(i=0; i<10; i++){
//     console.log(arr[i]);
// }
// o/p-1,2,3,4,5,6,7,8,8,10


// forEach
// let arr=[3,4,5,6,7,10];
// let ss=arr.forEach(function(val){
// console.log(val+2);
// });

                            //OBJECT

// understanding what are obj in J.s-
//[`key value pair`]

// let obj={
//     name:"saloni",
//     age:"21",
//     email:"salonij2211@gmail.com",
// };
//obj {name: 'saloni', age: '21', email: 'salonij2211@gmail.com'}

// let obj2=new Object();
// obj2
// {}

//creating obj ,accessing properties,delecting property and nested obj

//creating obj ,accessing
// let obj={
//     name:"saloni"
// }
// o/p
// obj.name
// 'saloni'
// obj['name']
// 'saloni'

//  delete
// let obj={
//     name:"saloni",
// };
// delete obj.name;
// o/p-obj
// {}

// let obj={
//     age:21,
// };
// delete obj.age;
//o/p- obj
// {}

// let obj={
//     age:21,
// };
// obj.age;
// obj
// {age: 21}

//nested obj
// let obj={
//     name:"saloni",
//     social:{
//         instagram:"kuchh",
//         facebook:"kuch h"
//     }
// }

//recongnise how obj are stored
// let obj={
//     name:"saloni",
//     age:21,
// }

//timing event -settimeout(),setinterval()
//settimeout()-ek particular time ke bbad chalta h
//setinterval()-bar bar chalta hai ek time me mtlb har ke second me chalta h
//cleartimeout()-jo time bnaya han bo time htane ke liye
//clearimterval()-jo inyerval bnaya h use htane ke liye


                        //  question solve


// ---

// # 🟡 Level 2 – Functional Thinking & Logic Tasks (Intermediate)

// 1. Write a higher-order function `runTwice(fn)` that takes another function and executes it two times.

// function runtwice(fn){
//     fn();
//     fn();
//     runtwice(function(){
//         console.log("hello");
//     });
// }


// 2. Create one pure function that always returns the same output for a given input, and one impure function using a global variable.

// function pure(a,b){
//     console.log(a+b);
// }
// let global=0;
// function impure(a){
//     global++;
//     console.log(a+global);
// }
// impure(3);
// impure(3);
// impure(3);

// pure(1,2);
// pure(1,2);
// 3. Write a function that uses object destructuring inside parameters to extract and print `name` and `age`.
// function abcd({name,age}){
//     console.log(name,age);
// }
// abcd({name:"saloni",age:21});
// 4. Demonstrate the difference between normal function and arrow function when used as object methods (the `this` issue).
// let obj ={
//     name:"sjain",
//     func: function(){
//         console.log(this);//this ki value {name: 'sjain', func: ƒ, func2: ƒ}
//     },
//     func2: () => {//arrow  function this ki value  parent se value  leta h or this ki value parent se lega iska parent obj h
//          console.log(this); //this ki value window hogi
//     },
// };
// obj.func();
// obj.func2();
// 5. Given an array of numbers, use `map()` to create a new array where each number is squared.

// let arr=[24,12,25,17,11,21,15,27,10];
// let newarr =arr.map(function(val){
//     if(val>20) return val;
// });
// console.log(newarr);
// o/p-9) [24, undefined, 25, undefined, undefined, 21, undefined, 27, undefined]

// let arr=[1,2,3,4,5,6,7,8,9,10];
// let newarr=arr.map(function(val){
// return val*val;
// });
// console.log(newarr);


// 6. Use `filter()` to get only even numbers from an array.
// let arr=[0,1,2,3,4,5,6,7,8,9,10];
// let newarr=arr.filter(function(val){
//    return val%2===0;
// });
// console.log(newarr);
// o/p-2,4,6,8,10 even

// let arr=[0,1,2,3,4,5,6,7,8,9,10];
// let newarr=arr.filter(function(val){
//    return val%2 !== 0;
// });
// console.log(newarr);
// o/p-1,3,5,7,9 odd

// 7. Use `reduce()` to find the total salary from an array of numbers `[1000, 2000, 3000]`.
// let salary =[1000, 2000, 3000];
// let totalsalary =arr.reduce(function(accumulator, val){
// return accumulator+val;
// },0);
// console.log(totalsalary );
//6000


// 8. Create an array of names and use `some()` and `every()` to test a condition (e.g., all names longer than 3 chars).

// let names=["salu" ,"om","salu","chuma","sim","madhu","pina""];
// let ans=names.some(function(val){
// return val.length>3;

// });

// let names=["salu","chuma","sim","madhu","pina"];
// let ans=names.every(function(val){//yh har ek elecment ko check karta hain
//     return val.length>3;
// });
// console.log(ans);
// 9. Create an object `user` and test the behavior of `Object.freeze()` and `Object.seal()` by adding/changing keys.

// let user={
//    name:"saloni",
//    age:"21",
//    email:"salonij2211@gmail.com", 
// }
// user.age=22;
// user.name="roshni"
// user.email="ros@12...."
// user
// o/p-{name: 'roshni', age: 22, email: 'ros@12....'}//hum name age sb change kar skte hai

// let user={
//    name:"saloni",
//    age:"21",
//    email:"salonij2211@gmail.com", 
// }
// // Object.freeze(user);//Object.freeze se hhum change nahi kar skte jo us obj ke amder de rhae  
// // user.age=22;
// // user.name="roshni"
// // o/p-user
// // {name: 'saloni', age: '21', email: 'salonij2211@gmail.com'}

// Object.seal(user);//Object.seal se hum change to kar skte lekin jise pehle acess kiya ho
// user.age=22;
// user.name="roshni"
// user.email="ros@12...."
// user.soical-"instagram"

// o/p-user
// {name: 'roshni', age: 22, email: 'ros@12....'}//pr social add nhi hokar aya

// 10. Create a nested object (`user → address → city`) and access the city name inside it.


// let obj={
//     user: {
//         name:"saloni",
//         address:{
//             city:"gwl"
//         },
//     },
// };
// obj.user.address.city
// let{city}=obj.user.address;
//o/p-city
//gwl



