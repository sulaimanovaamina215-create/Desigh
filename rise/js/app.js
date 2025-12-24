let swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  freeMode: true,
  navigation: {
    nextEl: ".slider_button-next",
    prevEl: ".slider_button-prev",
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
  },
});

const swiperComments = new Swiper(".commentsSLide", {
  slidesPerView: 1,
  spaceBetween: 30,
  freeMode: true,
  navigation: {
    nextEl: ".comments-next",
    prevEl: ".comments-prev",
  },
  breakpoints: {
    640: { slidesPerView: 2, spaceBetween: 20 },
    1024: { slidesPerView: 3, spaceBetween: 20 },
  },
});