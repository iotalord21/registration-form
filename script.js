const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const form = document.getElementById("registerForm");

const strengthText = document.getElementById("strength");

// NAME VALIDATION
nameInput.addEventListener("input", () => {
if(nameInput.value.length < 3){
document.getElementById("nameError").innerText="Name must be at least 3 characters";
}else{
document.getElementById("nameError").innerText="";
}
});

// EMAIL VALIDATION
emailInput.addEventListener("input", () => {

let pattern = /^[^ ]+@[^ ]+.[a-z]{2,3}$/;

if(!emailInput.value.match(pattern)){
document.getElementById("emailError").innerText="Invalid Email";
}else{
document.getElementById("emailError").innerText="";
}

});

// PHONE VALIDATION
phoneInput.addEventListener("input", () => {

let pattern = /^[0-9]{10}$/;

if(!phoneInput.value.match(pattern)){
document.getElementById("phoneError").innerText="Enter valid 10 digit phone";
}else{
document.getElementById("phoneError").innerText="";
}

});

// PASSWORD STRENGTH
passwordInput.addEventListener("input", () => {

let pass = passwordInput.value;

if(pass.length < 6){
strengthText.innerText = "Weak";
strengthText.style.color="red";
}
else if(pass.length < 10){
strengthText.innerText = "Medium";
strengthText.style.color="orange";
}
else{
strengthText.innerText = "Strong";
strengthText.style.color="green";
}

});

// SHOW/HIDE PASSWORD
document.getElementById("togglePassword").addEventListener("click", () => {

if(passwordInput.type === "password"){
passwordInput.type = "text";
}else{
passwordInput.type = "password";
}

});

// FORM SUBMISSION
form.addEventListener("submit", (e)=>{

e.preventDefault();

let submission = {

name: nameInput.value,
email: emailInput.value,
phone: phoneInput.value,
password: passwordInput.value

};

let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

submissions.push(submission);

localStorage.setItem("submissions", JSON.stringify(submissions));

alert("Registration Saved!");

form.reset();

});
