const swiperText = new Swiper('.swiper', {
    speed: 1600,
    mousewheel: { },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        prevEl: '.swiper-button-prex',
        nextEl: '.swiper-button-next',
    }
})
