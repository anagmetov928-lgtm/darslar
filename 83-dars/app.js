const getData = async (resurse)=> {
    console.log('Loading ...')
    const request = await fetch(resurse)
    const data = request.json()
    console.log(resurse)
    console.log('DONE !')
}

getData(API)