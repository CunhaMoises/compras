import { adicionarItem } from '../api.js'
import { listarItens } from '../api.js'
import { removerItens } from '../api.js'
const lista = document.querySelector('.lista')

const form = document.getElementById("form-item")

form.addEventListener('submit', async (event)=> {
    event.preventDefault()
    await adicionarItem()
    await listarItens()
    
}) 
lista.addEventListener('click', async (evento) => {

    const lixeira = evento.target.closest('.lixeira');

    if (!lixeira) return;

    const idItem = lixeira.dataset.id;

    await removerItens(idItem);
    await listarItens ()
});









