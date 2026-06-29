
// ==========================
// DARK MODE
// ==========================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML = "☀";

    }

    else{

        themeBtn.innerHTML = "☾";
    }

});



// ==========================
// REVEAL ANIMATION
// ==========================

const reveals = document.querySelectorAll(".reveal");

function revealSections(){

    reveals.forEach((item) => {

        const windowHeight = window.innerHeight;

        const revealTop = item.getBoundingClientRect().top;

        if(revealTop < windowHeight - 120){

            item.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();




// ==========================
// STORY MODAL
// ==========================

const storyBtn = document.getElementById("storyBtn");

const storyModal = document.getElementById("storyModal");

const closeStory = document.getElementById("closeStory");


storyBtn.addEventListener("click", () => {

    storyModal.classList.add("showStory");

});


closeStory.addEventListener("click", () => {

    storyModal.classList.remove("showStory");

});



window.addEventListener("click", (e) => {

    if(e.target === storyModal){

        storyModal.classList.remove("showStory");
    }

});




// ==========================
// SMOOTH HERO PARALLAX
// ==========================

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    let scrollValue = window.scrollY;

    hero.style.backgroundPositionY = scrollValue * 0.5 + "px";

});




// ==========================
// IMAGE FLOAT EFFECT
// ==========================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const moveX = (x / rect.width - 0.5) * 15;

        const moveY = (y / rect.height - 0.5) * 15;

        card.style.transform = 
        `rotateY(${moveX}deg) rotateX(${-moveY}deg) scale(1.04)`;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform = 
        "rotateY(0deg) rotateX(0deg) scale(1)";

    });

});




// ==========================
// BUTTON GLOW EFFECT
// ==========================

const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {

    btn.addEventListener("mouseenter", () => {

        btn.style.boxShadow = 
        "0 0 25px rgba(255,255,255,0.2)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.boxShadow = "none";

    });

});
