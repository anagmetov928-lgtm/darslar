// //setItem
// const name = 'Ahror'
// let age = 25
// localStorage.setItem('name',name)
// localStorage.setItem('age',age)


// const names = ['Ahror', 'Sardor', 'Doniyor']
// localStorage.setItem('names', JSON.stringify(names))

// // getItem
// const getNames = JSON.parse(localStorage.getItem('names'))
// console.log(typeof getNames)


const names = JSON.parse(localStorage.getItem('names'))
    ? JSON.parse(localStorage.getItem('names'))
    : []

   
console.log(JSON.parse(localStorage.getItem('names')))

if (names.length > 0) {
    names.forEach((name) => {
        console.log(name);
    })
} else {
    console.log("Hech qanday ism yo'q")
}