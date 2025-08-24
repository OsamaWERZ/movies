// let landingPage = document.querySelector(".home");

// let imageArray = ["home1.jpg" , "home2.jpg" , "home3.jpg"];

// landingPage.style.backgroundImage = 'url("img/home1.jpg)';


// let randomNumber = Math.floor(Math.random() * imageArray.length );


// let randomOption = true;


// function randomizeImgs(){
//   if( randomOption === true){
//     setInterval(() => {

//       let randomNumber = Math.floor(Math.random() * imageArray.length );
    
//       landingPage.style.backgroundImage = 'url("img/'+  imageArray[randomNumber] +'")';
    
//     }, 4000);
    
//   }
// }
// randomizeImgs();

let header = document.querySelector("header");
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");
let mainNavbar = document.querySelector("#mainNavbar");

// Handle navbar transparency on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        mainNavbar.classList.add("navbar-scrolled");
        mainNavbar.classList.remove("navbar-transparent");
    } else {
        mainNavbar.classList.remove("navbar-scrolled");
        mainNavbar.classList.add("navbar-transparent");
    }
});

// Original menu functionality (if menu icon exists)
if (menuIcon) {
    menuIcon.onclick = () => {
        navbar.classList.toggle("active");
    }
}

window.onscroll = () => {
    if (navbar) {
        navbar.classList.remove("active");
    }
    
    // Handle navbar scroll effect
    if (window.scrollY > 50) {
        mainNavbar.classList.add("navbar-scrolled");
        mainNavbar.classList.remove("navbar-transparent");
    } else {
        mainNavbar.classList.remove("navbar-scrolled");
        mainNavbar.classList.add("navbar-transparent");
    }
}

// Header shadow effect (if header exists)
if (header) {
    window.addEventListener('scroll', () => {
        header.classList.toggle("shadow", window.scrollY > 0);
    });
}

