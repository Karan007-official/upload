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

// function hello(city,age){
//   console.log(this.name+" living in " +city+ " and is "+age+" year old ");
// }

// const user={
//   name:"karan",

// }

// let karan=hello.bind(user,["pune",21])
// karan();

// let form = document.querySelector("form");
// let username = document.querySelector("#name");
// let role = document.querySelector("#role");
// let bio = document.querySelector("#bio");

// const UserManager = {
//   users: [],
//   init: function () {
//     form.addEventListener("submit", this.SubmitForm.bind(this));
//   },
//   SubmitForm: function (e) {
//     e.preventDefault();
//     this.adddUser();
  
//   },
//   adddUser() {  this.users.push({
//       username: username.value,
//       role: role.value,
//       bio: bio.value,
//     });
//   form.reset();},

//   renderUi:function(){
// this.users.forEach(fucntion(user){

// })
//   },
//   removeUser() {},
// };

// UserManager.init();


let form = document.querySelector("form");

let username = document.querySelector("#name");

let role = document.querySelector("#role");

let image = document.querySelector("#image");

let bio = document.querySelector("#bio");

let userList = document.querySelector("#user-list");


const UserManager = {

    users: [],


    init: function () {

        form.addEventListener(
            "submit",
            this.SubmitForm.bind(this)
        );

    },


    SubmitForm: function (e) {

        e.preventDefault();

        this.adddUser();

    },


    adddUser() {

        this.users.push({

            username: username.value,

            role: role.value,

            image: image.value,

            bio: bio.value,

        });

        form.reset();

        this.renderUi();

    },


    renderUi: function () {

        userList.innerHTML = "";

        this.users.forEach(function (user) {

            let card = document.createElement("div");

            card.className = "user-card";


            let img = document.createElement("img");

            img.src = user.image;


            let userInfo = document.createElement("div");

            userInfo.className = "user-info";


            let name = document.createElement("h3");

            name.textContent = user.username;


            let userRole = document.createElement("p");

            userRole.className = "role";

            userRole.textContent = user.role;


            let userBio = document.createElement("p");

            userBio.className = "bio";

            userBio.textContent = user.bio;


            userInfo.appendChild(name);

            userInfo.appendChild(userRole);

            userInfo.appendChild(userBio);


            card.appendChild(img);

            card.appendChild(userInfo);


            userList.appendChild(card);

        });

    },


    removeUser() {

    },

};


UserManager.init();

