// =======================
// Typing Animation
// =======================

const words = [
    "AI Enthusiast",
    "Future Software Engineer",
    "Creative Problem Solver",
    "Machine Learning Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typing.textContent = currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex == words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 100);

}

typeEffect();


// =======================
// Smooth Scroll
// =======================

document.querySelectorAll("nav a").forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});


// =======================
// Fade Animation
// =======================

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach(sec=>{

observer.observe(sec);

});


// =======================
// Active Navigation
// =======================

window.addEventListener("scroll",()=>{

let sections=document.querySelectorAll("section");

let navLinks=document.querySelectorAll("nav ul li a");

sections.forEach(sec=>{

let top=window.scrollY;

let offset=sec.offsetTop-150;

let height=sec.offsetHeight;

let id=sec.getAttribute("id");

if(top>=offset && top<offset+height){

navLinks.forEach(link=>{

link.classList.remove("active");

});

document.querySelector("nav a[href*="+id+"]").classList.add("active");

}

});

});