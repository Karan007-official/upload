// fetch("https://randomuser.me/api")
// .then(function(rawdata){
// return rawdata.json();
// }).then((data)=>{
//   console.log(data.results[0].name.first);
// })

// .catch((err)=>{
// console.log(err);
// })

// .then((rawdata)=>rawdata.json()).then((data)=>console.log(data.results[0]));


function getUsers(){
  fetch("https://randomuser.me/api/?results=5")
    .then(raw => raw.json())
    .then((data) => {
      document.querySelector(".users").innerHTML = "";
      data.results.forEach(function(user){
        // Create card
        let card = document.createElement("div");
        card.className = "bg-gray-800 shadow-lg rounded-lg max-w-sm w-full p-6";

        // Create flex container
        let flexDiv = document.createElement("div");
        flexDiv.className = "flex items-center space-x-4";

        // Create image
        let img = document.createElement("img");
        img.className = "w-16 h-16 rounded-full object-cover";
        img.src = user.picture.large;
        img.alt = "User avatar";

        // Create text container
        let textDiv = document.createElement("div");
        textDiv.className = "flex-1";

        // Create name
        let name = document.createElement("h2");
        name.className = "text-lg font-semibold text-white";
        name.textContent = user.name.first + " " + user.name.last;

        // Create email
        let email = document.createElement("p");
        email.className = "text-sm text-gray-400";
        email.textContent = user.email;

        // Create status
        let status = document.createElement("p");
        status.className = "text-xs text-green-400 mt-2";
        status.textContent = "Active";

        // Append elements
        textDiv.appendChild(name);
        textDiv.appendChild(email);
        textDiv.appendChild(status);

        flexDiv.appendChild(img);
        flexDiv.appendChild(textDiv);

        card.appendChild(flexDiv);
        document.querySelector(".users").appendChild(card);
      });
    });
}

getUsers();

document.querySelector("#refreshBtn")
  .addEventListener("click", function(){
    getUsers();
  });