import { adicionarItem } from '../api.js' 
import { listarItens } from '../api.js'
import { loading } from '../loading.js'
import { carregar } from '../api.js'
import { removerItens } from '../api.js'
import { limparCarrinho } from '../api.js'
import { finalizarCarrinho } from '../api.js'
import { procurarCarrinho } from '../api.js'

const lista = document.querySelector('.lista')
const finalizar = document.querySelector('.finish')




const item = document.getElementById('item')
const valor = document.getElementById('valor')
const quantidade = document.getElementById('quantidade')
const form = document.getElementById('form-compras')
const btn = document.querySelector('.btn')

async function adicionarEListar () {
    await adicionarItem ()
    await listarItens ()
}

loading(form,btn,adicionarEListar)

let inputValor = document.getElementById('valor')
let inputQtd = document.getElementById('quantidade')

//formata a entrada do input
Inputmask({
    alias: 'numeric',      // tipo numérico
    digits: 2,             // quantas casas decimais
    radixPoint: ',',       // separador decimal
    groupSeparator: '.',   // separador por milhar
    numericInput: true,    // igual a caixa eletrônico
    autoGroup: false,      // agrupa automaticamente os milhares
    digitsOptional: false, // casas decimais preenchidas automatiamente
    placeholder: '0',      // palceholder 0
    allowMinus: false      // proibe numeros negativos
}).mask(inputValor, inputQtd);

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


const avisoFinalizar = document.querySelector('.finalizar');

finalizar.addEventListener('click', async () => {
    try {
        finalizar.classList.add('loading');
        finalizar.disabled = true;

        await finalizarCarrinho();

        // Mostra a mensagem centralizada após finalizar com sucesso
        if (avisoFinalizar) {
            avisoFinalizar.classList.add('is-visible');

            setTimeout(() => {
                avisoFinalizar.classList.remove('is-visible');
            }, 2500); // some após 2,5s (opcional)
        }
    } catch (error) {
        console.error(error);
    } finally {
        finalizar.classList.remove('loading');
        finalizar.disabled = false;
    }
});
/*finalizar.addEventListener('click', async ()=> {

    try {
        finalizar.classList.add('loading')
        finalizar.disabled = true
        await finalizarCarrinho()

    } catch (error) {
        console.error(error)

    } finally {
        finalizar.classList.remove('loading')
        finalizar.disabled = false
    }
    
    

})*/









