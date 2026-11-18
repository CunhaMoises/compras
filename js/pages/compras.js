/*import { adicionarItem } from '../api.js' 
import { listarItens } from '../api.js'
import { removerItens } from '../api.js'
import { limparCarrinho } from '../api.js'
import { carregar } from '../api.js'
import { finalizarCarrinho } from '../api.js'
import { procurarCarrinho } from '../api.js'
const lista = document.querySelector('.lista')
const finalizar = document.querySelector('.btn-finish')
const aviso = document.querySelector('.finalizar')

const item = document.getElementById('item')
const valor = document.getElementById('valor')
const quantidade = document.getElementById('quantidade')

const form = document.getElementById("form-item")
console.log('ola console')
form.addEventListener('submit', async (event)=> {
    event.preventDefault()
    await adicionarItem()
    await listarItens()
    
}) 

document.addEventListener('DOMContentLoaded', async ()=> {
    await carregar()
})

lista.addEventListener('click', async (evento) => {

    const lixeira = evento.target.closest('.lixeira');

    if (!lixeira) return;

    const idItem = lixeira.dataset.id;

    await removerItens(idItem);
    await listarItens()
});

finalizar.addEventListener('click', async ()=> {
    await limparCarrinho()

})
/*finalizar.addEventListener('click', async ()=> {
    await finalizarCarrinho()
    aviso.style.transform = 'translatey(100%)'
    setTimeout( ()=> {
        aviso.style.transform = 'translatey(-200%)'
    },3000)

    

})*/

console.log('ola')








