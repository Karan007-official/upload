// let input=document.querySelector("input");

// function deBouncing(fnc,delay){
//   let timer;

// return function(...args){
//  clearTimeout(timer);
//  timer=setTimeout(()=>{
//   fnc(...args);
//  },delay);

// }

// }

// input.addEventListener("input",deBouncing(function(){
// console.log("hello");
// },2000))



let input=document.querySelector("input");

function Throttle(fnc,delay){
    let timer=0;
    return function(...args){
      let now=Date.now();
      if(now-timer>=delay){
        timer=now;
        fnc(...args);
      }
    }
}

input.addEventListener("input",Throttle(()=>{
  console.log("hello");
},1000))


