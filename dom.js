// dom-document object model
// frontend ki js 

// DOM 4 Pillars
// - Selection of an Element

// var h1 = document.querySelector('h1')

// var kuch = document.querySelector('h2')
// console.log(h1);


// - changing HTML 
//var h1 = document.querySelector('h1')

//h1.innerHTML='i am girl'

// - changing CSS 
// var h1=document.querySelector('h1')

// h1.innerHTML='Change css'

// h1.style.color='red'

// - Event listeners

// var box =document.querySelector('#box')
// box.innerHTML='heyhey'
// box.style.backgroundColor='blue'


                    //practice

// var h1 = document.querySelector('h1')
// var btn = document.querySelector('button')

// btn.addEventListener('click',function(){
//     h1.innerHTML='i am girl'
//     h1.style.color='red'
//     h1.style.fontSize='60px'
// })


// var h1 = document.getElementById('hero')
// var h1=document.querySelector('h1')

// h1.innerHTML='helo'

// var inc=document.querySelector('#inc')
// var h2=document.querySelector('h2')
// inc.addEventListener('click',function(){
//     console.log('jay ho');
// })




// var inc=document.querySelector('#inc')
// var dec=document.querySelector('#dec')
// var h2=document.querySelector('h2')
// var a=0
// inc.addEventListener('click',function(){
//     a++
//     h2.innerHTML=a
// })
// dec.addEventListener('click',function(){
//     a--
//     h2.innerHTML=a
// })


// task= make a counter


// var a = document.querySelector('.bulb')
// var btn = document.querySelector('button')
// btn.addEventListener('click',function(){
//     a.style.backgroundColour='red'
    
  
// })

// var bulb = document.querySelector("#bulb")
// var btn = document.querySelector("button")

// btn.addEventListener("click",function(){
//     bulb.style.backgroudColor = "yellow"
// })


                                       //day43


//html css change
// var ab = document.querySelector("h1")
// ab.innerHTML="bye"
// ab.style.color="red"
// ab.style.backgroundColor="pink"


// use eventlistner  click  nd change the html css change
// var ab = document.querySelector("h1")
// ab.addEventListener('click',function(){
//     ab.innerHTML="byeee"
// ab.style.color="black"
// ab.style.backgroundColor="yellow"
// console.log('hey ko karo by')
// })

// Math.random- yh apun ko random value dega range hogi 0 se 1 0 se 1 ke bich ke no.
//Math.floor- yh point me no. n dega diagram no. dega jese 100 tk  tb 55,36,78,98,76,
// var a = Math.random()*100
// var b = Math.floor(a)
// console.log(b);

//dono sath me likh skte h 
// var a = Math.floor(Math.random()*100)
// console.log(a);

// var box = document.querySelector('#ab')
// var btn = document.querySelector('button')

// btn.addEventListener('click',function(){
//     var c1=Math.floor(Math.random()*256)
//     var c2=Math.floor(Math.random()*256)
//     var c3=Math.floor(Math.random()*256)
//     console.log(c1,c2,c3);
//     box.style.backgroundColor = `rgb(${c1},${c2},${c3})`
//      box.innerHTML = `rgb(${c1},${c2},${c3})`
   
// })

// var arr = ['saloni','ritika','nikhil','sachin','vivek','sonali','bhumi']
// // var btn = document.querySelector('button')

// // btn.addEventListener('click',function(){//btn ka click
// var a = Math.floor(Math.random()*arr.length)
// console.log(arr[a]);
// //})

var arr=[
    {
        team:'ss',
        primary:'red',
        secondary:'blue'
    },
    {
        team:'pj',
        primary:'green',
        secondary:'yellow'
    },
    {
        team:'sj',
        primary:'black',
        secondary:'lightblue'
    },
    {
        team:'mjdf',
        primary:'cream',
        secondary:'gold'
    },
    {
        team:'sjdf',
        primary:'black',
        secondary:'lightblue'
    },
    {
        team:'mjdaf',
        primary:'cream',
        secondary:'gold'
    },
    {
        team:'sjadh',
        primary:'black',
        secondary:'lightblue'
    },
    {
        team:'mjhg',
        primary:'cream',
        secondary:'gold'
    }


    
]
 var btn=document.querySelector('button')
 var h1=document.querySelector('h1')
 var main=document.querySelector('main')
 btn.addEventListener('click',function(){
var num = Math.floor(Math.random()*arr.length)
h1.innerHTML=arr[num].team
h1.style.backgroundColor=arr[num].secondary
main.style.backgroundColor=arr[num].primary
// console.log(arr[num].team);
 })
// var a = Math.floor(Math.random()*arr.length)
// console.log(arr[a]);


