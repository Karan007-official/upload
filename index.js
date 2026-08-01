// let a=[1,2,3];
// let b=a;

// b.pop();

// let a=12;
// a+=3;
// a-=11;
// a*=2;

// a/=2;
// a%=3;

// let a=12>122?true:false;

//  let x=10;
//  let y=15;
//  if(x>=10 && y<24 ){
//   console.log("a");
//  }
//  else{
//   console.log("b");
//  }

// let isAdmin=true;
// let isLoggedIn=false;

// if(isAdmin || isLoggedIn){
//   console.log("Access granted");
// }
// else{
//   console.log("Access denied");
// }

// let temp=35;
// if(!(temp<30)){
//   console.log("hot");
// }
// else{
//   console.log(cold);
// }

// let a=0;
// if(a){
//   console.log("true");
// }
// else{
//   console.log(false);
// }

// let score=60;
// let grade=score>=90 ? "A" :score >=75 ?"B" : score>=60 ?"C":"fail";
// console.log(grade);

// let a=6;
// ++a;
// console.log(a);

// let x=3;
// let y=x++;
// console.log(x,y);

// let i=1;
// console.log(++i);
// console.log(i++);
// console.log(i++);
// console.log(++i);

// function getVal(val){
//   if(val<25) return 'A';
//   else if(val<50) return 'B'
//   else return 'C';
// }

// let a=getVal(1);
// console.log(a);

// function Rps(user,computer){
// if(user===computer)
// return "draw";

// if(user==="rock" && computer==="scissor") return "user";
// if(user==="scissor" && computer==="paper") return "user";
// if(user==="paper" && computer==="rock") return "user";

// return "computer";
//  }
//  console.log(Rps("rock","paper"));

// let x=2;
// switch(x){
//   case 1:
//   console.log("hello");
//   break;
//   case 2:
//   console.log("good moring");
//   break;
//   default:
//     console.log("error");
// }

// for(let i=1;i<=10;i++){
//   console.log(i);
// }

// let i=0;
// while(i<=10){
//    console.log(i);
//  i++;

// }

// let n = prompt("enter number");
// for (let i = 0; i <= n; i++) {
//   console.log(i);
// }

// for(let i=0;i<=10;i++){
//   console.log(i);
// }

// let a=10;
// while(a>0){
//   console.log(a);
//   a--;
// }

// for(let i=0;i<=20;i++){
// if(i%2==0){
//   console.log(i);
// }

// }

// let i=1;
// while(i<=15){
//   if(i%2!==0){
//     console.log(i);
//   }
//   i++;
// }

// function add(v1,v2){
// console.log(v1+v2);
// }
// add(2,3);
// add(32,23);

// function add(v1,v2,v3){
// console.log(v1+v2+v3);
// }
// add(2,4,5);

// function add(v1,v2){
//   console.log(v1+v2);
// }
// add(3,4);

// function abcd(a,b,c,...val){
// console.log(a,b,c,val);
// }
//  abcd(1,2,4,5,6,8,9,0,8,6,5,4,3,);

// return matlab jaha se aaya vahi daal denge
// return hamesha function ke andar se hi hoga
// function abcd(v){
//   return 12+v;
// }

// let val=abcd(12);
// console.log(val);

// let abcd=function(){

// }

// function a(val){
// val();
// }
// a(function (){
//   console.log("hello");
// });

// function a(val){

// }
// a(function (){

// })

// function hello(v){
// v();
// }
// hello(function (){
//   console.log("hello");
// })

// function hello(){
// return function(){
//   console.log("hello");
// }
// }
// hello()();

// pure
// let a=12;

// function ab(){
//   console.log("hello");

// }

// ab();
// function hui(){
// // ++a;
// }
// ++a;

// console.log(a);

// function a(){
//   let a=12;
//   return function(){
//     console.log(a);
//   }
// }

// function a() {
//   let ab = 12;
//   function b() {
//     let abc = 13;
//     function gbh9() {
//       let c = 14;
//     }
//   }
// }



// (function (){
// console.log("ehllo");
// })();




// ab();
// function ab(){

//   console.log("hello");
// }


// let ab=function(){
//   console.log(("hello"));
// }
// ab();



// let ab=(a,b)=>{
// return a*b;

// };

// console.log( ab(4,6));



// function getScore(...scores){
// let total=0;
//   scores.forEach(function(val){
//   total+=val;
// })
// return total;
// }
//  console.log( getScore(10,12,18,19)); 



// function checkAge(age){
//   if(age<18 )return "to young";
//   return "Allowed"
// }
// console.log(checkAge(23));



// function f(){
//   return ;

// }
// console.log(
// f()
// );



// let ab=function(){

// }
// ab();



// function ab(val){
// val();
// }
// ab(function (){
// console.log("hello");
// })

// function ab(){
//   return function (){
    
//   }
// }


// function ab(val){
// val();
// }

// ab(function(){

// })

// let total=0;
// function addTotal(num){
//   total+=num;
//   console.log(total);
// }

// addTotal(5);


// let total=0;
// function addTotal(num){
//   let newTotal=total;
//   newTotal+=num;
//   console.log(total);
//   console.log(newTotal);
// }

// addTotal(5);




// function ab(){
//   val=0;
//   return function(){
// console.log(val);
//   }
// }

// ab();



// function outer(){
//   let c=0;
//   return function(){
//     c++;
//     console.log(c);
//   }
// }
// const counter=outer();

// counter();
// counter();
// counter();



// (function ab(){
//   console.log(":hello");
// })();


 
// function bmi(weight,height)
// {

//   return weight/(height*height);

// }
// console.log(bmi(56,1.7).toFixed(2));



// function discountCalculator(discount){
//   return function(price){
// return price-price *(discount/100);



//   }
// }

// let ten=discountCalculator(10);
// let twenty=discountCalculator(20);
//  console.log(ten(1200));
//  console.log(twenty(1200));



// function counter(){
//   let count=0;
//   return function(){
//     count++;
//     return count;
//   }

// }

// let c=counter();
// console.log(c());
// console.log(c());
// console.log(c());


// let d=counter();
// console.log(d());
// console.log(d());
// console.log(d());



// function hello(val){
//   return val*5;
// }


// console.log(hello(5));



// (
//   function (){
//     const password="hello";
//     console.log(password);
//   }
// )();


// function sum(a, b) {
// return a + b;
// }
// let total = sum(5, 10);
// console.log(total);



// function sum(...nums) {
// return nums.reduce((acc, val) => acc + val, 0);
// }
// let nums = [1, 2, 3];
// console.log(sum(...nums)); // Spread
















// *************************************************************
// **    Array                                                 **
// **                                                         **
// **                                                         **
// *************************************************************





// let marks=[10,20,30,40,50];
// for(let i=0;i<marks.length;i++){
//   let a=marks[i]-marks[];
//   console.log(a);
// }




// let arr=[1,2,3,4,5,7,9,8];
// let newArr=arr.slice(1,4

// );
// console.log(newArr);
// console.log(arr);
// arr[3]=12;
// console.log(arr);



// let arr=[1,2,3,4,5,7,9,8];
// let a=arr.sort(function (a,b){
//   return b-a;
// });
// console.log(a);



// let arr=[19,294,354,63];
// let price=arr.map((num)=>{
//   return num+2;
// })
// console.log(price);

// let arr=[
//   {
//     name:"phone",price:100
//   },
//     {
//     name:"tv",price:1000000
//   },
//     {
//     name:"leptop",price:3567789
//   },
//     {
//     name:"tablet",price:1999,
//   },
// ];

// let costly=arr.filter((item)=>{
// return item.price>10000;
// })
// console.log(costly);





// let arr=[12,34,564,7686];

// let sum=arr.reduce((sum,nums)=>{
//   return sum+nums;
// },0);
// console.log(sum);




// let arr=[2,34,7,86,3,2,4,7,4,32,34];

// let find =arr.find((num)=>{
//   return num==34;
// })
// console.log(find);


// let users=[

// {name:"A",age:18},

// {name:"B",age:25}

// ];

// let find=users.find((user)=>{
//   return user.age>20;
// })
// console.log(find);



// let arr=["hello","world"];

// let split=arr.flatMap((val)=>{
// return val.split("");
// })
// console.log(split);


// let arr=[2,4,35,64];
// let[a,b]=arr;
// console.log([a,b]);


// let arr=[12,3,4,5,6,7,8,9,9,0,];
// let arr1=[...arr];
// arr1.pop();
// console.log(arr1);
// console.log(arr);



// let laptop = {

//     name:"HP",

//     price:50000,

//     seller:{

//         name:"HP Store",

//         city:"Delhi",

//         hello:"karan",

//     }

// };



// for (let key in laptop){
//    console.log(key,laptop[key]);
//       console.log(laptop[key]);
// }


// let {city,hello}=laptop.seller;




// let product = {
//     id: 101,
//     name: "HP Laptop",
//     brand: "HP",
//     stock: 20
// };

// // let obj={...product}



// let obj1=Object.assign({price:Infinity},product);

// console.log(obj1);



// console.log(product.name);
// console.log(product.price);

// product.price = 55000;
// product.discount = 20;

// console.log(product.price);
// console.log(product.discount);
// delete product.discount;



// let role="admin";

// let laptop = {
                                    
//     name:"HP",

//     price:50000,

//     seller:{

//         name:"HP Store",

//         city:"Delhi",

//         hello:"karan",

//     },
//     [role] :  "harsh",

// };

// let data=JSON.parse(JSON.stringify(laptop));
                   


// data.seller.city="Jaipur";

