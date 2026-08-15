
// method

// let obj={
//   name:"karan",
//   age:23,
//   sayName: function(){
//     console.log(this.age);
//   },
// }
// obj.sayName()



// EventHandler


// document.querySelector("h1").addEventListener("click",function(){
// console.log(this);
// })


// let obj={
//   name:"karan",
// }

// function  abcd(a,b,c,d){
//   console.log(this,a,b,c,d);
// }

// abcd.apply(obj,[1,2,3,4]);



function hello(city,age){
  console.log(this.name+"living in"+city+"and is"+age+"year old");
}

const user={
  name:"karan",
  age:25,

}

hello.call(user)
