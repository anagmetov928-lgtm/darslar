const API = "https"
const getData = (resourse) => {
    return newPromise((resolve, reject) => {
        const request = new XMLHttpRequest()
        request.addEventListener('readystatechange', () => {
            console.log(request)
        })
        request.open('GET', resourse)
        request.send()
    })
}

getData(API)
.then((data)=>{
    console.log(data)
})
.catch((err)=>{
    console.log(err)
})