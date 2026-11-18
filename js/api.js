
const config = {
    headers: {
    "Content-Type": "application/json",
    }
}

const API_URL = 'http://localhost:8080'
/*const PROD_URL = 'https://compras-api-31i6.onrender.com'

let carrinhoId;
const finalizar = document.querySelector('.btn-finish')


const svgCheck = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>'

const svgTrash = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash" aria-hidden="true"><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>'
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

//finalizar.disabled = true

async function adicionarItem() {
    try {
        let item = document.getElementById('item')
        let valor = document.getElementById('valor')
        let quantidade = document.getElementById('quantidade')
        

        if (item.value == '') {
            return item.style.borderColor = "red"
        } 

        if (valor.value == '') {
            return valor.style.borderColor = "red"                
        }

        if (quantidade.value == '') {
            return quantidade.style.borderColor = "red"            
        }

        item.style.borderColor = "black"
        valor.style.borderColor = "black"
        quantidade.style.borderColor = "black"
               
       
        // formata os valores do input
        let valorValue = document.getElementById('valor').value
        let quantidadeValue = document.getElementById('quantidade').value

        valorValue = parseFloat(valorValue.replace(/\./g,"").replace(",","."))
        quantidadeValue = parseFloat(quantidadeValue.replace(/\./g,"").replace(",","."))
        
        const resposta = await fetch('${API_URL}/api/carrinho/item', {
            method: "POST",
            credentials: 'include',
            ...config,
            body: JSON.stringify({
                nome:item.value,
                preco:valorValue,
                quantidade: quantidadeValue
            })
        })

        const dados = await resposta.json()
        
        if(!resposta.ok) {
            throw new Error(dados.erro);
            
        }

        carrinhoId = dados.carrinho_id

        // finalizar.disabled = false
        
        
        document.getElementById("form-item").reset()
    } catch (erro) {
        console.error(erro)
    }
}

async function listarItens () {
    try {
        carrinhoId
        const lista = document.querySelector('.lista')
        const total = document.querySelector('.total-bar')
        
        const resposta = await fetch(`${API_URL}/api/carrinho/item/${carrinhoId}`, {
            method: "GET",
            credentials: 'include',
            ...config,
        })
        const dados = await resposta.json()

        if(!resposta.ok) {
            throw new Error(dados.erro);
            
        }

        console.log(dados)

        

        // lista os itens do carrinho
        lista.innerHTML = ""
        dados.itens.forEach(item => {
            lista.innerHTML += `
                <div class="completed-item">
                    ${svgCheck}
                    <p class = "capitalize">${item.nome}</p>
                    <p>VALOR: R$ ${item.preco}</p>
                    <p>QTD.</p>
                    <p>${item.quantidade}</p>
                    <div class="lixeira" data-id="${item.id}">
                        ${svgTrash}
                    </div>
                    
                </div>
            `
        });

        

        // formata o total para moeda
        const totalFormatado = dados.total.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
        });

        total.innerHTML = `TOTAL : R$ ${totalFormatado}`

    } catch (erro) {
        console.error(erro)
    }
}

async function carregar() {
    try{
        const lista = document.querySelector('.lista')
        const total = document.querySelector('.total-bar')

        const resposta = await fetch(`${API_URL}/api/carrinho/ativo`, {
            method: "GET",
            credentials: 'include',
            ...config,
        })

        const dados = await resposta.json()
        console.log(dados)

        lista.innerHTML = ""
        dados.itens.forEach(item => {
            lista.innerHTML += `
                <div class="completed-item">
                    ${svgCheck}
                    <p class = "capitalize">${item.nome}</p>
                    <p>VALOR: R$ ${item.preco}</p>
                    <p>QTD.</p>
                    <p>${item.quantidade}</p>
                    <div class="lixeira" data-id="${item.id}">
                        ${svgTrash}
                    </div>
                    
                </div>
            `
        });

        total.innerHTML = `TOTAL = R$ ${dados.total}`



    }catch (erro) {
        console.error(erro)
    }
}

async function limparCarrinho() {
    try {
        const total = document.querySelector('.total-bar')
        const lista = document.querySelector('.lista')

        const resposta = await fetch(`${API_URL}/api/carrinho/limpar`, {
            method: "DELETE",
            credentials: 'include',
            ...config,
        })
        
        const dados = await resposta.json()
        console.log(dados)
        total.innerHTML =  'TOTAL = R$ 0,00'
        lista.innerHTML = ''

    } catch (erro) {
        console.error (erro)
    }
}

async function removerItens (idItem) {
    try {
        const resposta = await fetch(`${API_URL}/api/carrinho/item/${idItem}`, {
            method: "DELETE",
            credentials: 'include',
            ...config,
        })

        if(!resposta.ok) {
            throw new Error(dados.erro);
            
        }
        
    } catch (erro) {
        console.error(erro)
    }

}

async function finalizarCarrinho () {
    try {
        const lista = document.querySelector('.lista')
        const total = document.querySelector('.total-bar')
        const resposta = await fetch('http://localhost:8080/api/carrinho/finalizar', {
            method: "PATCH",
            credentials: 'include',
            ...config,
        })

       
        if(!resposta.ok) {
            throw new Error(dados.erro);
            
        }

        lista.innerHTML = ''
        total.innerHTML = 'TOTAL : R$ 00,00'
        finalizar.disabled = true


    } catch (erro) {
        console.error(erro)
    }
}

async function procurarCarrinho () {
    try {
        const resposta = await fetch('http://localhost:8080/api/carrinho', {
            method: "GET",
            credentials: 'include',
            ...config,
        })

        
        if(!resposta.ok) {
            throw new Error(dados.erro);
            
        }
        console.log(dados.status)

    } catch (erro) {
        console.error(erro)
    }
} */

async function cadastrar () {
    try {
        let nome = document.getElementById('nome')
        let email = document.getElementById('email')
        let senha = document.getElementById('senha')
        let p_email = document.querySelector('.p-email')

        if (nome.value == '') {
            return nome.style.borderColor = "red"
        } 

        if (email.value == '') {
            return email.style.borderColor = "red"                
        }

        if (senha.value == '') {
            return senha.style.borderColor = "red"            
        }

        nome.style.borderColor = "black"
        email.style.borderColor = "black"
        senha.style.borderColor = "black"

        const resposta = await fetch('http://localhost:8080/api/cadastro', {
            method: "POST",
            credentials: 'include',
            ...config,
            body: JSON.stringify({
                nome:nome.value,
                email:email.value,
                senha: senha.value
            })
        })

        const dados = await resposta.json()

        console.log('dados: ', dados)

        if (dados.erro === 'email ja cadastrado!') {
            p_email.innerHTML = 'E-mail ja cadastrado!'
            p_email.style.display = 'block'
            p_email.style.margin = '2% 0'
            p_email.style.color = 'red'
            email.style.marginBottom = '2px'

        }

        document.getElementById("form-item").reset()
    } catch (error) {
        console.error(error)
    }
}

export {
    cadastrar
    /*adicionarItem,
    listarItens,
    carregar,
    removerItens,
    limparCarrinho,
    finalizarCarrinho,
    procurarCarrinho,*/
}

