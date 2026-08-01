// let a=document.querySelector("h1");


// // a.innerHTML="hello karan kaise ho";


// a.innerHTML="<i>hello</>"
// console.dir(a);




// let a=document.querySelector('a');

// console.dir(a);

// a.href="https:///www.google.com";

// let a=document.querySelector('a');
// a.setAttribute("href","https://www.google.com")



// let img =document.querySelector("img");
// img.setAttribute("src","https://images.unsplash.com/photo-1779896412045-e62f132514f7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8");



// let a=document.querySelector("a");
// let b=a.getAttribute("href");
// console.log(b);

// let a=document.querySelector("a");


// a.removeAttribute("href");



// let h1=document.createElement("h1");
// h1.textContent="hello world";

// document.body.appendChild(h1);




// let h1=document.createElement("h1");
// h1.innerText="hello karan good morning";
// document.body.appendChild(h1);



// let p=document.querySelector("p");
// p.remove();

// let p=document.createElement("h1");

// p.textContent="hfvgsjk";

// document.querySelector("div").prepend(p);



// let h1=document.querySelector("h1");
// h1.textContent="world";



// let h1=
// document.querySelector("h1");

// h1.classList.toggle("hulu")
// h1.classList.remove("hulu")
// h1.classList.add("hulu");



// h1.style.color="red";
// h1.style.backgroundColor="yellow";

// h1.style.fontFamily="Gilroy"
// h1.style.textTransform="Uppercase"
// console.dir(h1);




// let total=0;
// let h1=document.querySelector("h1");
// let btn=document.querySelector("button");


// btn.addEventListener('click',()=>{
//   total++;

//   h1.innerHTML="cart"+total;
// })



    
// let input = document.getElementById("task");

// let btn = document.getElementById("add");

// let list = document.getElementById("list");

// btn.addEventListener("click", function () {

//     let li = document.createElement("li");

//     li.innerText = input.value;

//     list.appendChild(li);

//     input.value = "";

// });







// let apple=document.querySelectorAll("li");
// apple.forEach(function(val){
//   console.log(val.textContent);

  
// })


// let lis=document.querySelectorAll("li");

// for(let i=0;i<lis.length;i++){
//   console.log(lis[i]);
// }

// let p=document.querySelector("p");
// p.innerHTML="<b>Updated</b> by javascript";



// let img=document.querySelector("img");
// console.log(img.getAttribute("src"))

// img.setAttribute("src","https://images.unsplash.com/photo-1781204515883-9f6863f32c58?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D");



// let div=document.querySelector("div");
// div.setAttribute("title","some info");




// let h1=document.createElement("h1");
// h1.textContent="hello";
// document.body.appendChild(h1);
// console.dir(h1);



// let ul=document.querySelector("ul");
// let li =document.createElement("li");
// li.textContent="new li";

// ul.appendChild(li)



// let img=document.createElement("img");

// img.setAttribute("src","https://images.unsplash.com/photo-1778470075441-8b2c7ce123b7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMnx8fGVufDB8fHx8fA%3D%3D");

// img.classList.add("placeholder")
// document.querySelector("div").prepend(img);




// let ul=document.querySelector("ul");
// let li=document.querySelector("li");

// ul.removeChild(li);
             


// let li=document.querySelectorAll("ul li:nth-child(2n)");

// li.forEach((ele)=>{
// ele.classList.add("highlight");
// })



let input=document.querySelector("input");
let btn=document.querySelector("button");
let ul=document.querySelector("ul")

btn.addEventListener('click',()=>{
let li=document.createElement("li");

li.textContent=input.value;
ul.appendChild(li);
input.value="";
})
