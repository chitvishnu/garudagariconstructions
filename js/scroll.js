/*=========================================
        SCROLL REVEAL
=========================================*/

const revealElements = document.querySelectorAll(

'.about,\
.stats,\
.trusted-clients,\
.clients,\
.services,\
.projects,\
.equipment,\
.workforce,\
.safety,\
.contact,\
.location,\
.footer'

);

const revealOnScroll = () => {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element=>{

        const top = element.getBoundingClientRect().top;

        if(top < windowHeight-120){

            element.classList.add("show-section");

        }

    });

}

window.addEventListener("scroll",revealOnScroll);

window.addEventListener("load",revealOnScroll);