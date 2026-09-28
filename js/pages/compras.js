import { adicionarItem } from '../api.js'

const form = document.getElementById("form-item")

form.addEventListener('submit', async (event)=> {
    event.preventDefault()
    await adicionarItem()
}) 





