const getTodos = (callback) => {
    const request = new XMLHttpRequest()

    request.addEventListener('readystatechange', () => {

        if (request.readyState === 4 && request.status === 200) {
            const data = JSON.parse(request.responseText)
            callback(undefined, data)
        } else if (request.readyState === 4) {
            callback("Ma'lumotni olishini iloji yo'q !!!")
        }
    })

    request.open('GET', resurse)
    request.send()
}

getTodos('todos/ahror.json', (err, data) => {
    console.log(data)
    getTodos('todos/doniyor.json', (err, data) => {
        console.log(data)
        getTodos('todos/sardor.json', (err, data) => {
            console.log(data)
        })
    })
})