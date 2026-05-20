const getTodos = (resurse) => {
    return new Promise((resolve, reject) => {
        const request = new XMLHttpRequest()
        request.addEventListener('readystatechange', () => {
            if (request.readyState === 4 && request.status === 200) {
                const data = JSON.parse(request.responseText)
                resolve(data)
            } else if (request.readyState === 4) {
                reject("Ma'lumotni olishini iloji yo'q !!!")
            }
        })

        request.open('GET', "todos.json")
        request.send()
    })
}

getTodos()
.then((data)=>{
    console.log(data)
})
.catch((err)=>{
    console.log(err)
})


const internet = false

const getData = () => {
    return new Promise((resolve, reject) => {
        if (internet) {
            resolve("Some data 111")
        } else {
            reject("Some error")
        }
    })
}
getData()
    .then((data) => {
        console.log(data)
    })
    .catch((err) => {
        console.log(err)
    })