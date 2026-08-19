// Module Patter 
// iife


// let Bank=(function(){
// let bankbalnace=12000;

// function checkBalance(){
// console.log(bankbalnace);
// }
// function setBalance(val){
// bankbalnace+=val;
// }

// function  withDrawl(val){
//   if(val<=bankbalnace){
//     bankbalnace-=val;
//     console.log(bankbalnace);
//   }
// }

// return {
// check:  checkBalance,
//   set:setBalance,
//   draw:withDrawl
// };
// })();

// Bank.set(12000)
// Bank.check();





// function createProduct(name,price){
//   let stock=10;


//   return {
//     name,
//     price,

// checkStock(){
//   console.log(stock);
// },

//     buy(qty){
//       if(qty<=stock){
//         stock-=qty;
//         console.log(` ${qty} pieces booked- ${stock} pieces left`);
//       }
//       else{
//         console.error(`we only have ${stock} left`)
//       }

//     },

//     refill(qty){
//       stock+=qty;
//       console.log(`refilled the stock-${stock} pieces now.`);
//     },
//   };
// }


// let iphone=createProduct("inphone",60000);

// iphone.buy(6)


class YoutubeChannel{

  constructor() {
    this.subscribers=[];

  }
  subscribe(user){
    this.subscribers.push(user);
user.update(` ${user.name} you have subscribe the channel`);
  }
  unsubscribe(user){
  this.subscribers= this.subscribers.filter((sub)=> sub!==user);
user.update(`you have unsubscribe the channel`);
  
  


  }
  
  notify(message){
    this.subscribers.forEach((sub)=>sub.update(message));

  }

}
class User{
  constructor(name) {
    this.name=name;
    
  }
  update(data){
console.log(`${this.name} , ${data} `);
  }
}



let carry=new YoutubeChannel();
let user1=new User("karan");
let user2=new User("SAmit");


carry.subscribe(user1);
carry.subscribe(user2);



carry.notify("new video is live on the channel")