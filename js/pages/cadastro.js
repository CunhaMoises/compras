const form = document.getElementById('form-item')
import { cadastrar } from '../api.js'
console.log('hello world')
console.log('ola console')

form.addEventListener('submit', async (event)=>{
    event.preventDefault()

    const email = document.getElementById('email')

    if (!email.validity.valid) {
        email.style.borderColor = 'red'
        return
    }
    await cadastrar ()
    console.log('submit funcionando')
    

})