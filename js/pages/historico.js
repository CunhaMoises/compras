
import { listarCarrinhos } from "../api.js"
import {removerCarrinho} from "../api.js"
import {itensCarrinho} from "../api.js"


const card = document.querySelector('.history-card')

const divCard = document.querySelector ('.card-main-row')



document.addEventListener('DOMContentLoaded', async ()=> {
    await listarCarrinhos()
})



card.addEventListener('click', async (evento) => {
    const lixeira = evento.target.closest('.delete-btn');
    if (lixeira) {
        evento.stopPropagation();
        const carrinhoId = lixeira.dataset.id;
        await removerCarrinho(carrinhoId);
        await listarCarrinhos();
        return;
    }

    const linhaClickada = evento.target.closest('.card-main-row');
    if (!linhaClickada) return;

    evento.stopPropagation();
    const carrinhoId = linhaClickada.dataset.id;
    const completedEl = linhaClickada.nextElementSibling;

    if (!completedEl || !completedEl.classList.contains('completed-item')) return;

    // Se já está aberto, fecha
   if (completedEl.classList.contains('is-open')) {
        completedEl.classList.remove('is-open');
        return;
    }

    // Abre com transição e preenche sem duplicar
    completedEl.classList.add('is-open');
    await itensCarrinho(carrinhoId, completedEl);
});
