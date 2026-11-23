import { loading } from '../loading.js'
import { login } from '../api.js'

const form = document.getElementById('form-login')
const btn = document.querySelector('.btn-login')

loading(form, btn, async () => {
    console.log('Antes do login')

    await login()

    console.log('Depois do login')
})