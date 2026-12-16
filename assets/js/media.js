document.addEventListener("DOMContentLoaded", () => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.querySelector("#collections");
  if (!root) return;
  const pause = root.querySelector(".pause10");
  const banner = document.querySelector("#typed-text");
  if (!pause || !root.querySelector(".reel10")) return;
  let typed, slider;
  let paused = reduced;
  if (window.Swiper) {
    slider = new Swiper(".reel10", {
      slidesPerView: 1, spaceBetween: 20, speed: reduced ? 0 : 450,
      breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
      rewind: true, watchSlidesProgress: true,
      autoplay: { delay: 4500, pauseOnMouseEnter: true, disableOnInteraction: false },
      navigation: { prevEl: ".prev10", nextEl: ".next10" },
      pagination: { el: ".dots10", clickable: true },
      a11y: { prevSlideMessage: "Попередня добірка", nextSlideMessage: "Наступна добірка",
        paginationBulletMessage: "До позиції {{index}}" },
      on: { progress(s) {
        s.slides.forEach(el => { el.inert = !el.classList.contains("swiper-slide-visible"); });
      }}
    });
    root.classList.add("ready10");
    if (reduced) slider.autoplay.stop();
  }
  if (window.Fancybox) {
    Fancybox.bind('[data-fancybox="frames"]', {
      Carousel: { transition: "fade" },
      Images: { Panzoom: { maxScale: 3 } },
      on: {
        init: () => slider?.autoplay.stop(),
        destroy: () => { if (!paused) slider?.autoplay.start(); }
      }
    });
  }
  if (window.Typed && !reduced && banner) {
    banner.textContent = "";
    typed = new Typed("#typed-text", {
      strings: ["Кіно під твій настрій", "Два фільми на вибір", "Без спойлерів"],
      typeSpeed: 50, backSpeed: 30, backDelay: 2200, loop: true
    });
  }
  function changeMotion(stop) {
    paused = stop;
    if (stop) { slider?.autoplay.stop(); typed?.stop(); }
    else { slider?.autoplay.start(); typed?.start(); }
    pause.textContent = stop ? "▶ Пуск" : "Ⅱ Пауза";
    pause.setAttribute("aria-label", stop ? "▶ Пуск анімації" : "Ⅱ Пауза анімації");
  }
  changeMotion(paused);
  pause.addEventListener("click", () => changeMotion(!paused));
  root.querySelector(".reel10").addEventListener("focusin", e => {
    if (e.target.matches(":focus-visible")) changeMotion(true);
  });
});
