let name = "Rudra";
let age = 19;
let skill = "Web Development";
let college = "IILM University";

console.log(name);
console.log(age);
console.log(skill);
console.log(college);

function welcomeMessage(){
    console.log("Welcome to Rudra's Portfolio!");
    console.log("Thanks for visiting my website.");
}
welcomeMessage();

function aboutme(){
    console.log("Rudra Pratap Singh");
    console.log("IILM University");
    console.log("I am currently learing how does we connect html,css,java script.");
}
aboutme();
let button = document.getElementById("changeText");

button.addEventListener("click",function(){
    document.getElementById("message").innerText =
    "Thanks for visiting my portfolio Hope you find my site attractive :)"
});

let themebutton = document.getElementById("themeToggle");

themebutton.addEventListener("click",function(){
    document.body.classList.toggle("light-mode");
});

let menuButton = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click",function(){
    navLinks.classList.toggle("active");
});

let navItems = document.querySelectorAll("#navLinks a");

navItems.forEach(function(item){
    item.addEventListener("click",function(){
        navLinks.classList.remove("active");
    });
});

const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll",function() {
    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
});

backToTopButton.addEventListener("click",function(){
    window.scrollTo({
        top:0,
        behavior: "smooth"
    });
});