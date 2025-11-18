// ===== Typing Effect for Subtitle =====
const subtitle = document.querySelector("header p");
const text = subtitle.innerText;
subtitle.innerText = "";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        subtitle.innerText += text.charAt(index);
        index++;
        setTimeout(typeEffect, 40);
    }
}
typeEffect();


// ===== Smooth Scroll on Navigation Click (if added later) =====
document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});


// ===== Reveal Sections on Scroll =====
const sections = document.querySelectorAll("section");

function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(sec => {
        const boxTop = sec.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            sec.classList.add("visible");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// ===== Project Hover Glow Effect =====
const projectItems = document.querySelectorAll(".projects ul li");

projectItems.forEach(item => {
    item.addEventListener("mouseover", () => {
        item.style.textShadow = "0 0 10px rgba(74,144,226,0.8)";
    });
    item.addEventListener("mouseout", () => {
        item.style.textShadow = "none";
    });
});


// ===== Back to Top Button =====
const topButton = document.createElement("button");
topButton.innerText = "↑";
topButton.style.position = "fixed";
topButton.style.bottom = "25px";
topButton.style.right = "25px";
topButton.style.padding = "10px 15px";
topButton.style.borderRadius = "50%";
topButton.style.border = "none";
topButton.style.fontSize = "20px";
topButton.style.cursor = "pointer";
topButton.style.background = "#4A90E2";
topButton.style.color = "white";
topButton.style.display = "none";
topButton.style.boxShadow = "0 0 10px #888";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


// ===== Dynamic Footer Year =====
const footer = document.querySelector("footer");
footer.innerHTML = `© ${new Date().getFullYear()} Sumaiya Aktar | All Rights Reserved`;
