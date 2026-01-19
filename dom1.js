// var bulb=document.querySelector("#bulb")
// var btn = document.querySelector("button")
// var flag=0
// btn.addEventListener("click",function(){
//     if(flag == 0){
//          bulb.style.backgroundColor = "red"
//     console.log("cliocked")
//     flag=1
// } else {
//     bulb.style.backgroundColor ="transparent"
//     console.log("again clieckedf")
//     flag=0
// }

// })

// day43

// create Element
// appending a child

// var h1 =document.createElement('div')
// console.log(h1);

// var btn = document.querySelector('button')
// btn.addEventListener('click',function(){
//     var h1 =document.createElement('p')
//     h1.innerHTML='helloooooooo gwllllll'
//     var main = document.querySelector('main')
//     main.appendChild(h1)
//     // console.log(h1);
// })

// var btn=document.createElement('button')
// btn.innerHTML='dowload'
// var main = document.querySelector('main')
// main.appendChild(btn)

//43day

// var btn=document.createElement('button')
// btn.innerHTML='batch'
// var main=document.querySelector('main')
// main.appendChild(btn)

// var btn1=document.createElement('button1')
// btn1.innerHTML='suscribe'
// var main=document.querySelector('main')
// main.appendChild(btn1)


// var div=document.createElement('div')
// div.style.height='100px'
// div.style.width='100px'
//  div.style.width='100px'
// var main=document.querySelector('main')
// main.appendChild('div')


// var btn = document.querySelector('button')
// var main= document.querySelector('main')

// btn.addEventListener('click',function(){
//     var h1 = document.createElement('h1')
//     h1.innerHTML='haaye haaye'
//     console.log(h1);

//     var div = document.createElement('div')

//     var x =Math.random()*100
//     var y =Math.random()*100
//     var r=Math.random()*360
//     var c1=Math.floor(Math.random()*256)
//     var c2=Math.floor(Math.random()*256)
//     var c3=Math.floor(Math.random()*256)
//     div.style.height='50px'
//     div.style.width='50px'   

//     div.style.backgroundColor=`rgb(${c1},${c2},${c3})`
//      div.style.position='absolute'
//     div.style.left=x+'%'
//     div.style.top=y+'%'
//     div.style.rotate=r+'deg'
//     main.appendChild(div)

//     console.log(div);
// })

// var btn=document.querySelector('button')
// var main=document.querySelector('main')

// var arr =['hy','iam saloni jain','iam from gwalior',' currently i pursuing btn.onratechange', '3rd yr, bela in gwl']
// btn.addEventListener('click',function(){
//     var h1 =document.createElement('h1')
//     var x= Math.random()*80
//     var y= Math.random()*80
//     var rot= Math.random()*360
//     var scl= Math.random()*3

//     var a=Math.floor(Math.random()*arr.length)
//     h1.innerHTML=arr[a]
//     h1.style.position='absolute'
//     h1.style.left=x+'%'
//     h1.style.top=y+'%'
//     h1.style.rotate=rot+'deg'
//     h1.style.scale=scl
//     // console.log(h1);
//     main.appendChild(h1)

// })

// Task-
// make a ipL 2026 winnwr guessing game///pehle task diya tha


// when user clicks on button create h1, put random quote in it (from array), give them random position, rotation, scale, color(optional) and append them to parent