// function CreatePencil(name,price,color,company){

//   this.name=name;
//   this.price=price;
//   this.color=color;
//   this.company=company

// CreatePencil.prototype.write=function(text){
//   let h1=document.createElement("h1");
//   h1.textContent=text;
//   h1.style.color=this.color;
//   document.body.append(h1);
// };

// }

// let pencil1=new CreatePencil("Natraj",10,"black","natraj","Natraj");
// let pencil2=new CreatePencil("Dom's",15,"yellow","Doms","Doms");

// class BankAccount{
//   constructor(name,balance){
//     this.name=name;
//     this.balance=balance;
//   }

//   deposit(amount){
//     this.balance+=amount;
//   }
//   withdraw(amount){
//     this.balance-=amount;

//   }
//   showBalance(){
//     console.log(this.name+" "+" "+ this.balance);
//   }
// }

// const account1=new BankAccount("karan",10000);
// const account2=new BankAccount("karan",10000);
// const account3=new BankAccount("karan",10000);
// console.log(account1);
// console.log(account2);
// console.log(account3);

// class CreatePencil{
//   constructor(name,company,price,color){
//     this.name=name;
//     this.company=company,
//     this.price=price,
//     this.color=color;

//   }

//   erase(){
//       document.body.querySelectorAll("h1").forEach((ele)=> {
//         if(ele.style.color==this.color){
//           ele.remove();
//         }
//       });
//      }

//   write (text){
//     let h1=document.createElement("h1");
//     h1.textContent=text;
//     h1.style.color=this.color;
//     document.body.appendChild(h1);

//   }

// }

// let p1=new CreatePencil("natraj","Natraj",10,"black");
// let p2=new CreatePencil("Dmos","Doms",11,"blue");

// function Hello(fnc) {
//   setTimeout(fnc, Math.floor(Math.random() * 10) * 1000);
// }

// Hello(function () {
//   console.log("hey");
// });
                  


// function profileLeakarAao(username,cb){

// setTimeout(()=>{
// console.log(`Profile Fetch of ${username}`);
// cb();
// },2000)

// }

// profileLeakarAao("harsh",function(profileData){
// console.log(profileData );
// })

let pr=new Promise(function(res,rej){
  setTimeout(()=>{
let rn=Math.floor(Math.random()*10);
if(rn>5)
  res("resolved with "+rn);

else rej("Rejected with"+rn);
  },3000)
});

// pr.then(function(val){
// console.log(val);
// })
// .catch(function(val){
// console.log(val);
// })



async function abcd(){
try{
  let val=await pr;
  console.log(val);
}
catch(err){
  console.log(err);
}

}
abcd();