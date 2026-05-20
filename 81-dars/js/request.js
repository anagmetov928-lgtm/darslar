const API = 'https://randomuser.me/api/?results=9'

const overlay = document.getElementById('overlay')

const getData = (resource) => {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest()

    // Complexity is 7 It's time to do something...
    request.addEventListener('readystatechange', () => {
      if (request.readyState < 4) {
        console.log('Loading...')
      } else if (request.readyState === 4 && request.status === 200) {
        const data = JSON.parse(request.responseText)
        console.log(data.results)
      } else if (request.readyState === 4) {
        console.log('Error !!!')
      }
    })

    request.open('GET', resource)
    request.send()
  })
}

getData(API)