const request = new XMLHttpRequest()

request.addEventListener('readystatechange', () => {
    if (request.readyState === 4)
        console.log(request.responseText)
})

// open
request.open('GET', 'https://jsonplaceholder.typicode.com/todos/')

// send
request.send()