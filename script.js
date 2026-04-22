const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');
const overlay = document.getElementById('menu-overlay');

hamburger.addEventListener('click', ()=> {
    mobileMenu.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
});

const hideMenu = () => {
    mobileMenu.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
};

closeMenu.addEventListener('click', hideMenu);
overlay.addEventListener('click', hideMenu);

function Togglefaq(element) {
    const allitems = document.querySelectorAll('.faq-items');
    const content = element.querySelector('.faq-content');
    const img = element.querySelector('img');
    const openicon = "/image/plus.svg";
    const closeicon = "/image/minus.svg";
    const isopening = ! content.style.maxHeight; 

    allitems.forEach(item => {
        const itemcontent = item.querySelector('.faq-content');
        const itemimg = item.querySelector('img');
        itemcontent.style.maxHeight = null;
        itemimg.src = openicon;
    })

    if(isopening) {
    content.style.maxHeight = content.scrollHeight + "px";
    img.src = closeicon;
}
}

