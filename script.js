document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const slides = carousel.querySelectorAll(".carousel-slide");
  const prevBtn = carousel.querySelector(".prev");
  const nextBtn = carousel.querySelector(".next");
  const dotsContainer = carousel.querySelector(".carousel-dots");

  if (!slides.length) return;

  let currentIndex = 0;

  // Build pagination dots dynamically based on number of slides
  slides.forEach((_, idx) => {
    const dot = document.createElement("span");
    dot.classList.add("carousel-dot");
    if (idx === 0) dot.classList.add("active");
    dot.addEventListener("click", () => showSlide(idx));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".carousel-dot");

  function showSlide(index) {
    slides[currentIndex].classList.remove("active");
    dots[currentIndex].classList.remove("active");

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add("active");
    dots[currentIndex].classList.add("active");
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));
  }
});
