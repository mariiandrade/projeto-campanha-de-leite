const slides = [
    "/imagens/banner1.jpeg",
    "/imagens/banner2.jpeg",
    "/imagens/banner3.jpeg",
    "/imagens/banner4.jpeg",
];
var indiceAtual = 0;

function mostrarSlide() {
    var slide = document.getElementById("carrossel-slide");
    slide.style.backgroundImage = `url(${slides[indiceAtual]})`
}
function proximoSlide(){
    if(indiceAtual === slides.length -1){
        indiceAtual=0
    }else{
        indiceAtual++
    }
    mostrarSlide()
}
mostrarSlide()

setInterval(proximoSlide, 3000)

const btn = document.getElementById('btnMenu');
const menu = document.getElementById('menu');
const btnClose = document.getElementById('menuClose');
btn.addEventListener('click' , () => {
    menu.classList.add('isOpen')
}) 
btnClose.addEventListener('click' , () => {
    menu.classList.remove('isOpen')
}) 

 