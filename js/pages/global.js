const menu = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");
const menuBtn = document.querySelector(".menu-hamburguer")
console.log(menuBtn)
console.log(menu)
console.log(overlay)
function abrirMenu(){
    menu.classList.add("active");
    overlay.classList.add("active");
}

function fecharMenu(){
    menu.classList.remove("active");
    overlay.classList.remove("active");
}

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("active");
    overlay.classList.toggle("active");
    console.log('ola')

});

overlay.addEventListener("click", fecharMenu)
