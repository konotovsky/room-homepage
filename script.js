const content = [
  {
    title: "Discover innovative ways to decorate",
    description:
      "We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.",
  },
  {
    title: "We are available all across the globe",
    description:
      "With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we’re in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today.",
  },
  {
    title: "Manufactured with the best materials",
    description:
      "Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.",
  },
];

const track = document.querySelector(".hero__slider-track");
const slides = document.querySelectorAll(".hero__slide");

const title = document.querySelector(".hero__title");
const description = document.querySelector(".hero__description");

const nextBtn = document.querySelector(
  '.hero__slider-btn[aria-label="Next image"]',
);
const prevBtn = document.querySelector(
  '.hero__slider-btn[aria-label="Prev image"]',
);

const overlay = document.querySelector(".burger-overlay");
const openBtn = document.querySelector(".burger-menu__open");
const closeBtn = document.querySelector(".burger-menu__close");

let currentIndex = 0;

function updateSlider() {
  const offset = -currentIndex * 100;

  track.style.transform = `translateX(${offset}%)`;

  title.textContent = content[currentIndex].title;
  description.textContent = content[currentIndex].description;
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slides.length;

  updateSlider();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;

  updateSlider();
});

openBtn.addEventListener("click", () => {
  overlay.style.display = "block";
});

closeBtn.addEventListener("click", () => {
  overlay.style.display = "none";
});
