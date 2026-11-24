import { loading } from '../loading.js'
import { login } from '../api.js'

const form = document.getElementById('form-login')
const btn = document.querySelector('.btn')

loading(form, btn, async () => {

    await login()

})