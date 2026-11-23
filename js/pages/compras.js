import { adicionarItem } from '../api.js' 
import { listarItens } from '../api.js'
import { loading } from '../loading.js'
import { carregar } from '../api.js'
import { removerItens } from '../api.js'
import { limparCarrinho } from '../api.js'
/*import { finalizarCarrinho } from '../api.js'
import { procurarCarrinho } from '../api.js'*/

const lista = document.querySelector('.lista')
const finalizar = document.querySelector('.btn-finish')
const aviso = document.querySelector('.finalizar')


const item = document.getElementById('item')
const valor = document.getElementById('valor')
const quantidade = document.getElementById('quantidade')
const form = document.getElementById('form-compras')
const btn = document.querySelector('.btn-add')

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
    console.log(lixeira)

    if (!lixeira) return;

    const idItem = lixeira.dataset.id;
    console.log(idItem)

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

    

    console.log('ola')
})*/









