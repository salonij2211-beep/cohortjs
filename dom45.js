//setTimeout-delay
//setinterval-controlled loop

// console.log('hlw.');

// setTimeout(function(){
//     console.log('hlw1.');
// },4000)
// console.log('hlw2.');

// setTimeout(function(){
//     console.log('hlw1.');
// },6000)
// setTimeout(function(){
//     console.log('hlw2.');
// },2000)
// setTimeout(function(){
//     console.log('hlw3.');
// },4000)

// var user='saloni'
// var btn = document.querySelector('button')
// var h1 = document.querySelector('h1')
// btn.addEventListener('click',function(){
//     console.log('button ko click kiya');
//      h1.innerHTML='changing user....'
//     setTimeout(function(){
//         h1.innerHTML='i am salonijain'
//         // console.log('hy');
//     },4000)                            
// })

// setInterval(function(){
//     console.log('hello guys')
// },100)


// var a=0
// var ruko=setInterval(function(){
//     a++
//     console.log(a);
// },50);
// setTimeout(function(){
//     clearInterval(ruko)
// },5000);

//card
// var a=0
// var btn=document.querySelector('button')

//  var h2 =document.querySelector('h2')
//     var inner =document.querySelector('.inner')

// btn.addEventListener('click',function(){

//     btn.style.pointerEvents='none'

//     var num =50+Math.floor(Math.random()*50)
//     // console.log(num);  

   
//    var int= setInterval(function(){
//         a++
//         h2.innerHTML=a+'%'
//         inner.style.width=a+'%'
//     //  console.log(a);   
//     },num);
//     setTimeout(function(){
//         clearInterval(int)
//         btn.innerHTML='Dowload'
//         btn.style.opacity=0.5
//         console.log('Dowload in' ,num/10, 'second');
//     },num*100);
    
// })


//46day

// var img = document.querySelector('img')
// var love = document.querySelector('#love')
// img.addEventListener('click',function(){
//     love.style.opacity=1
//     love.style.transform='translate(-50%,-50%) scale(1) rotate(0deg)'

//     setTimeout(function(){
//         love.style.transform='translate(-50%,-280%) scale(1) rotate(60deg) '
//     },1000)
//     setTimeout(function(){
//           love.style.opacity=0
//         love.style.transform='translate(-50%,-50%) scale(0) rotate(-60deg) '
//     },1200)
// })

//47day

// var arr=[
//     {
//         name:'sjain',
//         age: 21,
//         city:'gwl',
//     },
//     {
//         name:'shreya jain',
//         age:20,
//         city:' s gwl',
//     },
//     {
//         name:'asta jain',
//         age:22,
//         city:'a gwl',
//     },
//     {
//         name:'shivani jha',
//         age:19,
//         city:'gwl',
//     }
// ]
// var sum=0
// arr.forEach(function(elem){
//     sum =sum+elem.age
// })
// console.log(sum/arr.length);



// var arr =[10,20,30,40]
// var sum = 0
// arr.forEach(function(elem,idx){
//     sum=sum+elem
//     // console.log(elem,idx,sum)
// })
//     console.log(sum);

var arr =[

  {
    username: "Amit Sharma",
    image: "https://via.placeholder.com/150",
    profession: "Software Engineer",
    description: "Passionate about building scalable web applications."
  },
  {
    username: "Neha Verma",
    image: "https://via.placeholder.com/150",
    profession: "Graphic Designer",
    description: "Loves creating creative and user-friendly designs."
  },
  {
    username: "Rahul Mehta",
    image: "https://via.placeholder.com/150",
    profession: "Digital Marketer",
    description: "Expert in SEO, social media, and online branding."
  },
  {
    username: "Priya Singh",
    image: "https://via.placeholder.com/150",
    profession: "Content Writer",
    description: "Writes engaging content for blogs and websites."
  }

];
var sum=''
arr.forEach(function(elem){
sum=sum +`<div class="card">
    <img src="${elem.image}" alt="">
    <h3>${elem.username}</h3>
    <h4>${elem.profession}</h4>
    <p>${elem.description}</p>
 </div>`
// console.log(elem.profession);
})
// console.log(sum);
var main =document.querySelector('main')
main.innerHTML=sum

  