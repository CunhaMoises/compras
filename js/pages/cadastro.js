const form = document.getElementById('form-cadastro')
const btn = document.querySelector('.btn-cadastrar')
import { cadastrar } from '../api.js'
import { loading } from '../loading.js'

loading(form,btn,cadastrar)




