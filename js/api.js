const config = {
    headers: {
    "Content-Type": "application/json",
    }
}


const API_URL = 'https://api.calculacompras.com.br'
/*const PROD_URL = 'https://api.calculacompras.com.br'*/
//cont API_URL = 'http://127.0.0.1:8080'

let carrinhoId;
const finalizar = document.querySelector('.finish')


const svgCheck = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>'
const svgTrash = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash" aria-hidden="true"><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>'
const svgCalendar = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar-days" aria-hidden="true" class="lucide lucide-calendar-days calendar"><path d="M8 2v3"></path><path d="M16 2v3"></path><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path><path d="M8 13h.01"></path><path d="M12 13h.01"></path><path d="M16 13h.01"></path><path d="M8 17h.01"></path><path d="M12 17h.01"></path><path d="M16 17h.01"></path></svg>'


async function cadastrar () {
    try {
        let nome = document.getElementById('nome')
        let email = document.getElementById('email')
        let senha = document.getElementById('senha')
        let confirmar_senha = document.getElementById('confirmar-senha')

        let p_email = document.querySelector('.p-email')
        let p_senha = document.querySelector('.p-senha')
        let p_confirmar_senha = document.querySelector('.p-confirmar-senha')

        if (nome.value == '') {
            return nome.classList.add('erro')
        } 

        if (email.value == '') {
            return email.classList.add('erro')     
        }

        if (senha.value == '') {
            return senha.classList.add('erro')
        }

        if (confirmar_senha.value == '') {
            return senha.classList.add('erro')
        }

        nome.classList.remove('erro')
        email.classList.remove('erro')
        senha.classList.remove('erro')

        // não permite espaço no campo senha
        if (/\s/.test(senha.value)) {
            p_senha.innerHTML = "A senha não pode conter espaços."
            p_senha.style.color = "red"
            p_senha.style.marginBottom = "3%"
            return
        } 

        // verifica as senhas digitadas
        if (confirmar_senha.value != senha.value) {
            p_confirmar_senha.innerHTML = "As senhas digitadas são diferentes."
            p_confirmar_senha.style.color = "red";
            p_confirmar_senha.style.marginBottom = "3%"
            p_confirmar_senha.style.textAlign = "center"
            return
        }

        const resposta = await fetch(`${API_URL}/api/cadastro`, {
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

        
        
        if(dados.erro === 'Preencha os campos corretamente!') {
            p_senha.innerHTML = 'Preencha os campos corretamente!'
            p_senha.style.marginBottom = '5%'
            p_senha.style.color = 'red'
            throw dados.erro
        }

        if (dados.erro === 'email ja cadastrado!') {
            p_email.innerHTML = 'E-mail ja cadastrado!'
            p_email.style.display = 'block'
            p_email.style.margin = '2% 0'
            p_email.style.color = 'red'
            email.style.marginBottom = '2px'
            throw dados.erro

        }

        // guarda o email e redireciona a pagina
        if(resposta.ok) {
            sessionStorage.setItem("usuario_email", dados.usuario_email)
            
            window.location.href = 'codigoLogin.html'
        }        

        document.getElementById("form-cadastro").reset()
    } catch (error) {
        console.error(error)
        throw error
    }
}

async function verificarLogin () {
    try {
        const codigo = document.getElementById('codigo')
        const p = document.getElementById('erro')
        const emailStorage = sessionStorage.getItem("usuario_email")

        const resposta = await fetch(`${API_URL}/api/cadastro/codigo`, {
            method: "POST",
            credentials: 'include',
            ...config,
            body:JSON.stringify({
                codigo:codigo.value,
                usuario_email:emailStorage
            })
        })

        const dados = await resposta.json()

        if(dados.erro === 'Código inválido!') {
            p.innerHTML = 'Código inválido!'
            p.style.display = 'block'
            p.style.color = 'red'
            p.style.textAlign = 'center'
            throw dados.erro
        }

        if(dados.erro === 'Insira os dados corretamente!') {
            p.innerHTML = 'Insira o código antes de enviar!'
            p.style.display = 'block'
            p.style.color = 'red'
            p.style.textAlign = 'center'
            throw dados.erro
        }

        

        if (dados.erro === 'Código expirado, gere outro por favor!') {
            p.innerHTML = 'Código expirado, gere outro por favor!'
            p.style.display = 'block'
            p.style.color = 'red'
            p.style.textAlign = 'center'
            throw dados.erro
        }

        if(resposta.ok) {
            window.location.href = 'compras.html'
        }

    } catch (error) {
        console.log('erro: ', error)
        throw error
    }
} 

async function reenviar () {
    try {
        const p = document.getElementById('erro')   
        let p_timer = document.getElementById('timer')
        const btn = document.querySelector('.btn')
        const reenviarBtn = document.querySelector('.reenviar')
        const inputCodigo = document.getElementById('codigo')

        const emailStorage = sessionStorage.getItem("usuario_email")

        const resposta = await fetch(`${API_URL}/api/cadastro/codigo/reenviar`, {
            method: "POST",
            credentials: 'include',
            ...config,
            body:JSON.stringify({
                usuario_email:emailStorage
            })
        })

        const dados = await resposta.json()

        if(dados.erro === 'Numero de tentativas máxima atingida, tente novamente mais tarde') {
            p.innerHTML = 'tente novamente mais tarde'
            p.style.display = 'block'
            p.style.color = 'red'
            btn.disabled = true
            reenviarBtn.disabled = true
            inputCodigo.disabled = true
            p_timer.innerHTML = '00:00'
            throw dados.erro
        }

        if(resposta.ok) {
            p.style.display = 'block'
            p.innerHTML = 'código reenviado com sucesso!'
            p.style.color = '#69db7c'
        }


        
    } catch (error) {
        console.error('erro: ', error)
        throw error
        
    }
}

async function login () {
  
    let email = document.getElementById('email')
    let senha = document.getElementById('senha')
    let p_senha = document.querySelector('.p-senha')
    let form = document.getElementById('form-login')
    

    if (email.value == '') {
        return email.style.borderColor = "red"                
    }

    if (senha.value == '') {
        return senha.style.borderColor = "red"            
    }

    email.style.borderColor = "black"
    senha.style.borderColor = "black"

    const resposta = await fetch(`${API_URL}/api/login`, {
        method: "POST",
        credentials: 'include',
        ...config,
        body : JSON.stringify({
            email: email.value,
            senha : senha.value
        })
    })

    const dados = await resposta.json()

    if(dados.erro === 'Usuario ou senha inválidos!') {
        p_senha.innerHTML = 'Usuario ou senha inválidos!'
        p_senha.style.display = 'block'
        p_senha.style.color = 'red'
        p_senha.style.margin = '2% 0 3% 11%'
        senha.style.marginBottom = '2px'
        throw dados.erro
    }

    if(dados.message === 'usuario logado!') {     
        
        window.location.href = 'home.html'
    }

        

  
}

async function adicionarItem() {
    try {
        let item = document.getElementById('item')
        let valor = document.getElementById('valor')
        let quantidade = document.getElementById('quantidade')
        const mensagemLimiteCarrinho = document.querySelector('.mensagemLimiteCarrinho')
        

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
        
        const resposta = await fetch(`${API_URL}/api/carrinho/item`, {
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

        console.log(dados)
        console.log('carrinho_id: ', dados.carrinho_id)
        
        if (resposta.status === 401) {
            return window.location.href = '/sessaoExpirada.html'
        }

        if (dados.erro === 'Limite de 5 carrinhos finalizados atingido. Exclua um carrinho para criar outro.') {
            mensagemLimiteCarrinho.innerHTML = 'Limite atingido, Exclua 1 carrinho.'
        }

        if(!resposta.ok) {
            throw new Error(dados.erro);

            
        }

        carrinhoId = dados.carrinho_id

        
        document.getElementById("form-compras").reset()
    } catch (error) {
        console.error(error)
        throw error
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

        

        // lista os itens do carrinho
        lista.innerHTML = ""
        dados.itens.reverse().forEach(item => {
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

    } catch (error) {
        console.error(error)
        throw error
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

        lista.innerHTML = ""
        dados.itens.reverse().forEach(item => {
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

            total.innerHTML = `TOTALe = R$ ${dados.total}`
        });




    }catch (error) {
        console.error(error)
        throw error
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

        if (resposta.status === 401) {
            return window.location.href = '/sessaoExpirada.html'
        }
        
        const dados = await resposta.json()

        total.innerHTML =  'TOTAL = R$ 0,00'
        lista.innerHTML = ''

    } catch (error) {
        console.error (error)
        throw error
    }
}

async function removerItens (idItem) {
    try {
        const resposta = await fetch(`${API_URL}/api/carrinho/item/${idItem}`, {
            method: "DELETE",
            credentials: 'include',
            ...config,
        })

        const dados = await resposta.json()

        if (resposta.status === 401) {
            return window.location.href = '/sessaoExpirada.html'
        }

        if(!resposta.ok) {
            throw new Error(dados.erro, 'idItem: ', idItem);
        }
        
    } catch (error) {
        console.error(error)
        throw error
    }

}

async function finalizarCarrinho () {
    try {
        const lista = document.querySelector('.lista')
        const total = document.querySelector('.total-bar')
        const aviso = document.querySelector('.finalizar')

        const resposta = await fetch(`${API_URL}/api/carrinho/finalizar`, {
            method: "PATCH",
            credentials: 'include',
            ...config,
        })

        if (resposta.status === 401) {
            return window.location.href = '/sessaoExpirada.html'
        }        
       
        if(!resposta.ok) {
            throw new Error(dados.erro);
            
        }

        lista.innerHTML = ''
        total.innerHTML = 'TOTAL : R$ 00,00'

        if (aviso) {
            aviso.classList.add('is-visible');
            setTimeout(() => {
                aviso.classList.remove('is-visible');
            }, 2000);
        }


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

    } catch (erro) {
        console.error(erro)
    }
} 

async function listarCarrinhos () {
    try {

        const card = document.querySelector('.history-card')

        const resposta = await fetch(`${API_URL}/api/carrinho`, {
            method: "GET",
            credentials: 'include',
            ...config,
        })

        const dados = await resposta.json()     
        console.log('dados de listar carrinhos: ', dados)   

        card.innerHTML = ""
        dados.forEach(carrinho => {
            card.innerHTML += `
                <div class="card-main-row" data-id="${carrinho.id}">
                    <div class="item-left">
                        <div class="icon-box bg-brown">
                            ${svgCalendar}
                        </div>
                        <span class="item-name">${new Date(carrinho.createdAt).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div class="item-right">
                        <span class="total-label">Total = <strong>R$ ${carrinho.total.toFixed(2).replace('.', ',')}</strong></span>
                        <button class="delete-btn"  data-id="${carrinho.id}" aria-label="Excluir">
                        ${svgTrash}
                        </button>
                    </div>
                </div>
                <div class="completed-item">
                <div class="itens1">
                    <div class="headerItens">
                        <p class = "capitalize">Item</p>
                        <p>Valor</p>
                        <p>QTD.</p>
                        <p>Total</p>
                    </div>
                </div>
                                
            </div>
            `
        })


        
        if(!resposta.ok) {
            throw new Error(dados.erro);
            
        }

    } catch (erro) {
        console.error(erro)
    }

}

async function removerCarrinho (idCarrinho) {
    try {
        const resposta = await fetch(`${API_URL}/api/carrinho/${idCarrinho}`, {
            method: "DELETE",
            credentials: 'include',
            ...config,
        })

        const dados = await resposta.json()
        
        if(!resposta.ok) {
            throw new Error(dados.erro);
            
        }

    } catch (erro) {
        console.error(erro)
    }
}

async function itensCarrinho(idCarrinho, completedEl) {
    try {
        const resposta = await fetch(`${API_URL}/api/carrinho/finalizado/${idCarrinho}`, {
            method: "GET",
            credentials: 'include',
            ...config,
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.erro);
        }

        const listaItensHtml = dados.itens.map(item => `
            <div class="itens">
                <p class="capitalize">${item.nome}</p>
                <p>R$ ${item.preco.toFixed(2).replace('.', ',')}</p>
                <p>${item.quantidade}</p>
                <p>R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</p>
            </div>
        `).join('');

        const itens1 = completedEl.querySelector('.itens1');
        itens1.innerHTML = `
            <div class="headerItens">
                <p class="capitalize">Item</p>
                <p>Valor</p>
                <p>QTD.</p>
                <p>Total</p>
            </div>
            ${listaItensHtml}
        `;
    } catch (erro) {
        console.error(erro);
    }
}
/*async function itensCarrinho (idCarrinho) {
    try {
        
        const seila = document.querySelector('.itens1')
        const headerItens = document.querySelector('.headerItens')


        const resposta = await fetch(`${API_URL}/api/carrinho/finalizado/${idCarrinho}`, {
            method: "GET",
            credentials: 'include',
            ...config,
        })
            
            
        const dados = await resposta.json()

        headerItens.style.display = 'flex'
        
        
        console.log('dados do carrinho: ',dados)
        console.log('sei la: ',seila)

        dados.itens.forEach (item => {
            seila.innerHTML += `
                
                <div class="itens">
                    <p class = "capitalize">${item.nome}</p>
                    <p>R$ ${item.preco}</p>
                    <p>${item.quantidade}</p>
                    <p>${item.preco*item.quantidade}</p>
                </div>
            
            `

        }) 

        
        
        


        if(!resposta.ok) {
            throw new Error(dados.erro);
                
        }

    } catch (erro) {
        console.error(erro)
    }
}*/

export {
    cadastrar,
    login,
    adicionarItem,
    listarItens,
    carregar,
    removerItens,
    limparCarrinho,
    verificarLogin,
    reenviar,
    listarCarrinhos,
    removerCarrinho,

    finalizarCarrinho,
    procurarCarrinho,
    itensCarrinho
}

