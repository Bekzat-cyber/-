const header = document.querySelector(".header");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");
const orderButtons = document.querySelectorAll("[data-product]");

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".slider__dot");
const revealItems = document.querySelectorAll(".reveal");

const WHATSAPP_NUMBER = "77719739139";

function handleHeaderScroll() {
  if (window.scrollY > 8) {
    header.classList.add("header--scrolled");
  } else {
    header.classList.remove("header--scrolled");
  }
}

handleHeaderScroll();
window.addEventListener("scroll", handleHeaderScroll);

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav--open");
    navToggle.classList.toggle("is-active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("nav--open");
      navToggle.classList.remove("is-active");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function openWhatsApp(productName) {
  const message = `Здравствуйте! Хочу заказать стикеры: ${productName}.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

orderButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const productName = button.dataset.product || "интересующий меня набор";
    openWhatsApp(productName);
  });
});

let currentSlide = 0;
let sliderInterval = null;

function showSlide(index) {
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === index);
  });

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
  });

  currentSlide = index;
}

function nextSlide() {
  const nextIndex = (currentSlide + 1) % slides.length;
  showSlide(nextIndex);
}

function startSlider() {
  if (slides.length < 2) return;
  sliderInterval = setInterval(nextSlide, 4200);
}

function resetSlider() {
  if (sliderInterval) clearInterval(sliderInterval);
  startSlider();
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    resetSlider();
  });
});

showSlide(0);
startSlider();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}