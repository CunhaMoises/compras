
export function loading(form,btn,callback){
    console.log('evento submit')
    console.log('form')
    console.log('btn')

    form.addEventListener('submit', async (event) => {
        event.preventDefault()
        btn.classList.add('loading')
        btn.disabled = true

        try {
            await callback()
            console.log("calback foi chamado")

        } catch (error) {
            console.error(error)

        } finally {
            btn.classList.remove('loading')
            btn.disabled = false
        }
    })
}
