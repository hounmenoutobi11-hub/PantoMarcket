const track = document.querySelector('.carousel_track');
let currentIndex = 0;

function nextSlide() {
    if (currentIndex < 3) {
        currentIndex++;
        const cardWidth = document.querySelector('.product_detail_content').offsetWidth + 30;
        track.style.transition = 'transform 0.4s ease';
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
}

function prevSlide() {
    if (currentIndex > 0) {
        currentIndex--;
        const cardWidth = document.querySelector('.product_detail_content').offsetWidth + 30;
        track.style.transition = 'transform 0.4s ease';
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
}




