function login(){

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

if(email === "" || password === ""){

alert("Please enter your email and password.");

}
else{

alert("Login Successful!");

window.location.href = "dashboard.html";

}

}

function joinQueue(service){

alert("You joined the " + service + " queue successfully!");

}