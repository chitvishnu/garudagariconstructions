// Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

target.scrollIntoView({

behavior:"smooth"

});

});

});

// Sticky Navbar

window.addEventListener("scroll",()=>{

const header=document.querySelector(".header");

header.classList.toggle("sticky",window.scrollY>50);

});
document.querySelectorAll(".nav-menu a").forEach(link=>{

link.addEventListener("click",()=>{

document.querySelector(".nav-menu").classList.remove("active");

});

});