document.getElementById("form").addEventListener("submit", function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let phone=document.getElementById("phone").value;
let message=document.getElementById("message").value;
let error=document.getElementById("error");

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(name=="" || email=="" || phone=="" || message==""){
error.innerHTML="All fields are required";
}
else if(!email.match(emailPattern)){
error.innerHTML="Enter a valid email address";
}
else if(phone.length<10){
error.innerHTML="Enter a valid phone number";
}
else{
error.style.color="green";
error.innerHTML="Form submitted successfully!";
}

});
