export function loading(form,btn,callback){

    form.addEventListener('submit', async (event) => {
        event.preventDefault()
        btn.classList.add('loading')
        btn.disabled = true

        try {
            await callback()

        } catch (error) {
            console.error(error)

        } finally {
            btn.classList.remove('loading')
            btn.disabled = false
        }
    })
}
