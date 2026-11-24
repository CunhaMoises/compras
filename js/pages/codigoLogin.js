import { loading } from '../loading.js'
import { verificarLogin } from '../api.js'
import { reenviar } from '../api.js'

const form = document.getElementById('form-login')
const btn = document.querySelector('.btn')
const timer = document.getElementById('timer')
const ancora = document.querySelector('.reenviar')
const p = document.getElementById('erro')

// tempo que mostra os 2 minutos que o código ainda é válido

let intervalo
function temporizador () {
    clearInterval(intervalo)
    let tempo = 120
    intervalo = setInterval(() => {
        const minutos = Math.floor(tempo / 60)
        const segundos = tempo % 60
    
        timer.textContent = 
            `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`
    
        tempo--
    
        
    }, 1000)
    
    if (tempo < 0) {
        clearInterval(intervalo)
        timer.textContent = '00:00'
    }
}

temporizador ()

btn.addEventListener('click', ()=> {
    loading(form, btn, async () => {
    
        await verificarLogin()
    })
    
})

ancora.addEventListener('click', async (event)=> {
    event.preventDefault()
    try {

        await reenviar()

        temporizador ()
    } catch (error) {
        if(error === 'Numero de tentativas máxima atingida, tente novamente mais tarde') {
            
            clearInterval(intervalo)
            
        }
        console.error('erro ancora: ', error )
    }
})




