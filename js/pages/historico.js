console.log('antes')
import { listarCarrinhos } from "../api.js"
import {removerCarrinho} from "../api.js"

const card = document.querySelector('.history-card')

document.addEventListener('DOMContentLoaded', async ()=> {
    console.log('antes da função')
    await listarCarrinhos()
    console.log('depois da função')
})

card.addEventListener('click', async (evento)=>{
    const lixeira = evento.target.closest('.delete-btn')

    if(!lixeira) return
    const carrinhoId = lixeira.dataset.id
    await removerCarrinho (carrinhoId)
    console.log('carrinhoId: ', carrinhoId)
    await listarCarrinhos ()
})