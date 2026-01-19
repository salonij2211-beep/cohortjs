// var let const
// var a;
// var a = 12;
// let a;
// let a=10;
// const a=23;
// const a;// const ko hum esa n likh skte kyu const a hoga to arror hoga

//,,,declarations and initialization
// var a; //declare karna
// var a=12; //declara and initialize 
// window me add hota h
// function scoped hota h
// app firse declare kar skte ho and error nhi ayega
// var a = 10;
// var a = 12; // var same name ke ho skte
// let a = 10;
// let b = 12; //let same name ka n ho skta
// let dulha = "sj"
// let dulhan= "sr" 
//o/p:- dulha
// 'sj'
// dulha+"wed"+dulhan
// final o/p 'sjwedsr'
//const me value n change hoti fixed hoti h
// jese 
// ex:-const a=3%;

// global scope ;-
//ex- var a=12;
// function scoped ;-
// function abcd(){
// if(true){
// var a=30;
// let b=30;
//}
// }
// block scope;-
// {
// let a =21;
//}

// reassignment, redeclaration
// var a =12;
// a=32;
// var a = 40;
// let a=24; dubara se var ya let ka use karna declara hota h
// lekin dubara se var ka use redeclaration lekin let me use  n kr skr skte agr krege to arror ayega
// let b=3;
// b=32; value ko reassign karna

//tdz temporal dead zone-utna area jitna j.s ko pta to hai ki yh variable ko access karta hai prbo value n de skta yh let, cons me ho skta h var me n
// console.log(a) 
// let a=10;

//hoisting- jb var ko j.s me bnate h to var do hisso me toot jata h uska declara part upr jata uska initialization part niche jata h
//var- hoist-undefined
//let-hoist-x
//const-hoist-X
// console.log(a)
// var a=12;
//var a=undefined; //declara
//a=10;// initialization part
 
//practice
// console.log(nm);
// var nm="harsh";
//ans;- console.log(nm);
// var nm="undefine";
// nm="harsh";

// var nm="undefine";
// console.log(nm);
// nm="harsh";

//2.
// console.log(age);
// let age=25; let se age ki value n mang skte kyuki bo let se mana hai arror ayega

// 3.
// var x=1;//global
// {
//     var x=2; //var karly bracket ki respect n karta hai
// }
// console.log(x);

// 4.
// let a=10;//global scope
// {
//     let a=20;
//     console.log("inside" , a);
// }//block scope
//  console.log("outside" , a);
// 5.
// if(true){
//     var a =10;
//     let b =20;
// }
// console.log(a);
// console.log(b);
6.
//const person = {name:"saloni"};
//person.name="jain"; //allow
//person={}; // not allow


//day1

//console.log("hey");//browser console log ko normal show krte h 
//console.info("hey");// kuch kuch browser console info ko alg alg tarike se show krte h unke age ek i ka sign a jata h
//console.warn("hey");// warn yellow color me show krata h
//console.arror("hey");//error bta ta hai
// 

//prompt
// let nm=prompt("name?");
// console.log(nm);

//alert
//alert("heyheyhey");

//string -("") duble code me likhi jye 
// ya('')single code me likha jye bo string h
//"h$" "67#" "6%7" "47$" string h
//"1234" not string

//"" ex- "how are you mr".slice(7,11)
// o/p- 'you'

// ``slice template-strings (template literal ``)
//"harsh 2+2" yh + n hoga
//`harsh ${2+2}`yh +ho jyega
// `harsh ${2+2}`
// 'harsh 4'
// `divide ${20/4}`
// 'divide 5'
// `minus ${100-90}`
// 'minus 10'
 
//split replace includes
// `plus ${100+90}`
// 'plus 190'
// "sjain".split()
// ['sjain']
// "sjain".split('')
// (5) ['s', 'j', 'a', 'i', 'n']
// "saloni jain".split(' ')
// (2) ['saloni', 'jain']
// "saloni jain".split('a')
// (3) ['s', 'loni j', 'in']

// replace
// "saloni jain".replaceAll('a','o')
// 'soloni join'
// "saloni jain".replace('a','k')
// 'skloni jain'

//replace
// "saloni jain".includes('s') yh check krta h jo word include kiya bo h ki  n
// true
// "saloni jain".includes('g')
// false

//assignment esi topic ke
// let msg="i love sheryians.";
// msg.slice(2,6);
// 'love'

// msg.split('')
// (17) ['i', ' ', 'l', 'o', 'v', 'e', ' ', 's', 'h', 'e', 'r', 'y', 'i', 'a', 'n', 's', '.']

// msg.replace("love","study at");
// 'i study at sheryians.'

// let name="harsh";
// console.log(` 4. hey ${name},welcoe to js!`);


// msg.includes("love");
// true