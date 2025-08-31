var menu = document.getElementById('menuBar');
var menuBtn = document.getElementById('menuBtn');
var header = document.getElementById('header');

menuBtn.onclick = () => {
    menu.classList.toggle('menuActive')
};
window.onscroll = () => {
    menu.classList.remove('menuActive')
};

window.addEventListener("scroll", function() {
    header.classList.toggle("sticky", window.scrollY > 20);
});

