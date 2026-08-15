document.body.style.backgroundColor = "";

const green =document.querySelector('.js-green');
const red =document.querySelector('.js-red');
const blue =document.querySelector('.js-blue');
const random =document.querySelector('.js-random');

 green.addEventListener('click',()=>{
  document.body.style.backgroundColor = "rgb(151, 199, 151)";
 })

  red.addEventListener('click',()=>{
  document.body.style.backgroundColor = "rgb(199, 151, 151)";
 })

 blue.addEventListener('click',()=>{
  document.body.style.backgroundColor = "rgb(151, 175, 199)";

 })

    function randomColor(){
         let num1=Math.floor(Math.random() * 255) + 1
         let num2=Math.floor(Math.random() * 255) + 1
         let num3=Math.floor(Math.random() * 255) + 1
     const color=`rgb(${num1},${num2},${num3})`;
      return color
    }

     random.addEventListener('click',()=>{
      const color=randomColor();
         console.log(color);
  document.body.style.backgroundColor =color;

 })