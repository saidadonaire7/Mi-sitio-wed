const redcolor = document.querySelector('.red-btn');
const carbutton = document.getElementById('carbutton');
const imageCard = document.querySelector('.image-card');

redcolor.addEventListener('click', function () {
    carbutton.style.backgroundColor = 'red';
    imageCard.style.backgroundImage = 'url("red-benz.webp")';
});