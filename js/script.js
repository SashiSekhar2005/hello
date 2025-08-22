
// Swiper js main Sliding
var swiper = new Swiper(".mySwiper", {
  loop: true, // infinite loop
    autoplay: {
      delay: 3000, // time between slides (ms) → 3 sec
      disableOnInteraction: false, // ke
    },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });    
    

// for Animation On Scroll
  AOS.init();


   var swiper1 = new Swiper(".mySwiper1", {
      slidesPerView: 3,
      spaceBetween: 30,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });