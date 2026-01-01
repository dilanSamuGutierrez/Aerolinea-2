const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  origin: "bottom",
  distance: "30px",
  duration: 800,
  reset: true,
};

ScrollReveal().reveal(".hero__content h1", {
  ...scrollRevealOption,
  delay: 100,
});

ScrollReveal().reveal(".hero__content p", {
  ...scrollRevealOption,
  delay: 250,
});

ScrollReveal().reveal(".hero__btn", {
  ...scrollRevealOption,
  delay: 400,
});

ScrollReveal().reveal(".hero__socials a", {
  ...scrollRevealOption,
  interval: 120,
  delay: 500,
});

ScrollReveal().reveal(".hero__card", {
  origin: "right",
  distance: "80px",
  duration: 900,
  interval: 200,
  reset: true,
});




ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".header__content p", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".header__btns", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".destination__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".showcase__image img", {
  ...scrollRevealOption,
  origin: "left",
});
ScrollReveal().reveal(".showcase__content h4", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".showcase__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".showcase__btn", {
  ...scrollRevealOption,
  delay: 1500,
});

function animateCounter(counter) {
  const target = parseFloat(counter.dataset.target);
  const isDecimal = target % 1 !== 0;
  const isThousands = target >= 1000;

  let current = 0;
  const steps = 60;
  const increment = target / steps;

  function update() {
    current += increment;

    if (current >= target) {
      current = target;
    }

    let value = current;

    if (isDecimal) {
      value = current.toFixed(1);
    } else {
      value = Math.floor(current);
    }

    if (isThousands) {
      value = Math.floor(current / 1000) + "K";
    }

    counter.textContent = value + (counter.dataset.suffix || "");
    
    if (current < target) {
      requestAnimationFrame(update);
    }
  }

  update();
}


ScrollReveal().reveal(".banner__card", {
  ...scrollRevealOption,
  interval: 500,
  beforeReveal: function (el) {
    const counter = el.querySelector("h4");
    if (!counter.classList.contains("counted")) {
      counter.classList.add("counted");
      animateCounter(counter);
    }
  },
});


ScrollReveal().reveal(".discover__card", {
  ...scrollRevealOption,
  interval: 500,
});

const swiper = new Swiper(".swiper", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
});


const cards = document.querySelectorAll(".hero__card");
let currentIndex = 0;

setInterval(() => {
    cards[currentIndex].classList.remove("active");
    currentIndex = (currentIndex + 1) % cards.length;
    cards[currentIndex].classList.add("active");
}, 3500); // cambia cada 3.5 segundos

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    nav.classList.add("nav--scrolled");
  } else {
    nav.classList.remove("nav--scrolled");
  }
});

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

