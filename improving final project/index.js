// Carousel
let slideIndex = 0;
const slides = document.querySelectorAll(".carousel .slides img");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
}

function prevSlide() {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

showSlide(slideIndex);

// Contact Form Sanitize & Validate
const form = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");

form.addEventListener("submit", function(e){
    e.preventDefault();

    function sanitize(input) {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    }

    const name = sanitize(form.name.value);
    const email = sanitize(form.email.value);
    const message = sanitize(form.message.value);

    if(name && email && message){
        formResult.innerHTML = `Thank you, ${name}! Your message has been received.`;
        form.reset();
    } else {
        formResult.innerHTML = "Please fill all fields correctly.";
    }
});

// Visitor Counter using LocalStorage
let visitors = localStorage.getItem("visitors") || 0;
visitors++;
localStorage.setItem("visitors", visitors);
document.getElementById("visitorCount").innerText = visitors;
