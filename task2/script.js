const themeBtn =
document.getElementById("theme-btn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle(
"dark-mode"
);

});

const form =
document.getElementById(
"contactForm"
);

form.addEventListener(
"submit",
function(e){

e.preventDefault();

alert(
"Message Sent Successfully!"
);

form.reset();

});