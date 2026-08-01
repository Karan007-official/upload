// let h1=document.querySelector("h1");

// let dbclick=()=>{
//   h1.style.color="yellow";
// }

// h1.addEventListener('dblclick',dbclick);

// h1.removeEventListener('dblclick',dbclick);

// let input=document.querySelector(".in");
// input.addEventListener('input',(evt)=>{
//   if(evt.data !==null){
//     console.log(evt.data);

//   }
// })

// let p=document.querySelector("p");

// let mouse=()=>{
//   p.style.color="yellow";
// }

// p.addEventListener('mouseover',mouse);
// p.addEventListener('mouseout',mouse);

// let sel=document.querySelector("select");
// let h1=document.querySelector("#h");

// sel.addEventListener('change',(dets)=>{

//   h1.textContent=`${dets.target.value} device selected`

// });





//   let h1=document.querySelector("h1")

// window.addEventListener("keydown",(e)=>{
// if(e.key===" "){
// h1.textContent="SPC"
// }
//   else{
//  h1.textContent=e.key;
//   }
// })





// let btn= document.querySelector("#btn");
// let input =document.querySelector("input");

// btn.addEventListener("click",()=>{

// input.click();

// });
// input.addEventListener("change",(e)=>{

//  if(e.target.files){
//  const file=e.target.files[0];
//  if(file){
//   btn.textContent=file.name;
//  }
//  }

// })





// let form = document.querySelector("form");

// let main = document.querySelector("#main");

// let inputs = document.querySelectorAll("input");
// form.addEventListener("submit", (e) => {
//   e.preventDefault();

//   let card = document.createElement("div");
//   card.classList.add("card");

//   let profile = document.createElement("div");
//   profile.classList.add("profile");

//   card.appendChild(profile);

//   let img = document.createElement("img");
//   img.setAttribute(
//     "src",
//     inputs[0].value,
//   );

//   let h3 = document.createElement("h3");
//   h3.textContent = inputs[1].value;
//   let h5 = document.createElement("h5");
//   h5.textContent = inputs[2].value;
//   let p = document.createElement("p");
//   p.textContent = inputs[3].value;

//   profile.appendChild(img);
//   card.appendChild(profile);

//   card.appendChild(h3);
//   card.appendChild(h5);
//   card.appendChild(p);

//   main.appendChild(card);


//   inputs.forEach((inp)=>{

//     if(inp.type!="submit"){
// inp.value=" ";
//  } })
// });





// let Sel=document.querySelector("select");
// let h=document.querySelector("h1");

// Sel.addEventListener('change',(val)=>{
//   h.textContent=`${val.target.value} your Device`;


// })





// let btn=document.querySelector("#btn");

// let input=document.querySelector("#file");
// btn.addEventListener('click',()=>{
// input.click();
// });

// input.addEventListener('change',(val)=>{
//  if(val.target.files){
//   const file=val.target.files[0];

//    if(file){
//   btn.textContent=file.name;
//  }
//  }

  
// })

// let abcd=document.querySelector("#abcd");

// abcd.addEventListener("mouseover",()=>{
//   abcd.style.backgroundColor="yellow"
// })



// abcd.addEventListener("mouseout",()=>{
//   abcd.style.backgroundColor="red";
// })




// let abcd=document.querySelector("#abcd");

// window.addEventListener("mousemove",(e)=>{
  
// abcd.style.top=e.clientY+"px";
// abcd.style.left=e.clientX+"px";

// })


// window.addEventListener("mousemove",function(e){

// document.body.style.backgroundColor=
// `rgb(${e.clientX%255},
// ${e.clientY%255},
// 150)`;

// });


// window.addEventListener("mousemove",function(e){

// let dot=document.createElement("div");

// dot.style.width="5px";
// dot.style.height="5px";
// dot.style.borderRadius="50%";
// dot.style.background="red";
// dot.style.position="absolute";

// dot.style.left=e.clientX+"px";
// dot.style.top=e.clientY+"px";

// document.body.appendChild(dot);

// });




// let nav=document.querySelector("#nav");
// nav.addEventListener("click",()=>{
//   alert("hello")
// })



// let ul=document.querySelector("ul");

// ul.addEventListener("click",(e)=>{
//   e.target.classList.toggle("lt")
// })
 

// input.addEventListener("paste", () => {
//     console.log("Pasted");
// });



// let input = document.querySelector("input");
// let span = document.querySelector("span");
// input.addEventListener("input",()=>{

 
// let left=20-input.value.length;
// if(left<0){
//   span.textContent=left;
//   span.style.color="red";
// }else{
//   span.textContent=left;
//     span.style.color="black";
// }

// })

