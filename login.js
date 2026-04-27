function strongpassword(pass){
    return /^(?=.[A-Z])(?=.\d)(?=.[!@#$%^&(),.?":{}|_<>]).+$/.test(pass);
}
function login(){

let user=document.querySelector("#user");
let pass=document.querySelector("#pass");
let error_msg=document.querySelector(".error-msg");
    error_msg.style.display="none";

 if(user.value.endsWith("@gmail.com") && strongpassword(pass.value)){
   localStorage.setItem("loggedIn","true");
   localStorage.setItem("username",user.value);
    alert("welcome " +user.value );
    window.location.href="kotaksimple2.html";
}else{
    error_msg.style.display="block";
}
}