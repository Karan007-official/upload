// function clickmiter(){
//   let click=0;
//   return function(){
//     if(click<5){
//       click++;
//       console.log(`Clicked :${click} time`);
//     }
//     else{
//       console.error("limit exceeded ,try after sime time");
//     }
//   }

// }

//   let hello=clickmiter()
//   hello();
//   hello();
//   hello();
//   hello();

//   let hello1=clickmiter();
//   hello1()
//   hello1()
//   hello1()

// function Creatertoaster(config) {
//   return function (Notification) {
//     let parent = document.createElement("div");

//     let div = document.createElement("div");
//     div.className = `${config.theme === "white" ? "bg-gray-100 text-black" : "bg-gray-800 text-white"} px-6 py-3 rounded shadow'lg pointer-event-none ${config.postionX === "right" ? "right-10" : "left-10"}  ${config.postionY === "top" ? "top-10" : "bottom-10"}   `;
//     div.textContent = Notification;
//     document.body.appendChild(div);

//     setTimeout(() => {
//       document.body.removeChild(div);
//     }, config.duretion * 1000);
//   };
// }

// let toaster = Creatertoaster({
//   postionX: "left",
//   postionY: "top",
//   theme: "dark",
//   duretion: 3,
// });

// toaster("this  is the dummy notification");







function createToaster(config){
return function(str){
let div=document.createElement("div");
div.textContent=str;

div.className=`inline-block ${config.theme==="yellow" ? " bg-gray-800 text-white" : "bg-gray-800 text-black"} px-6 py-3 rounded shadow-lg pointer-events-none`;

document.querySelector(".parent").appendChild(div);

if(config.positionX!=="left" ||config.positionY!=="top"){
  document.querySelector(".parent").className+=`${config.positionX==="right" ? "right-5":"left-5"} ${config.positionY==="bottom" ? "bottom-5":" top-5"}`
}

setTimeout(()=>{
document.querySelector(".parent").removeChild(div);
},config.duration*1000);

}
}
let toaster=createToaster({
  positionX:"left",
  positionY:"bottom",
  theme:"yellow",
  duration:3,

})

toaster("Download Done");

setTimeout(()=>{
toaster("hello goodmorning");
},2000)