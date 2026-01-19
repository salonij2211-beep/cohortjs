// when user clicks on button create h1, put random quote in it (from array), give them random position, rotation, scale, color(optional) and append them to parent

var btn=document.querySelector('button')
var main=document.querySelector('main')
var arr=["Believe in yourself",
  "Never give up",
  "Stay positive",
  "Dream big",
  "Work hard"]
btn.addEventListener('click',function(){

    var p = document.createElement('p')
    p.style.width='100px'
    p.style.height='100px'
    
    // p.style.position='absolute'
    // p.style.left=x+'%'
    // p.style.top=y+'%'
    // p.style.rotate=rot+'deg'
    // p.style.scale=scl
    main.appendChild(p)

})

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















//var btn = document.querySelector('button')
// btn.addEventListener('click',function(){
//     var h1 =document.createElement('p')
//     h1.innerHTML='helloooooooo gwllllll'
//     var main = document.querySelector('main')
//     main.appendChild(h1)
//     // console.log(h1);
// })