const ismlar = ['ahror', 'sardor', 'doniyor', 'farxod']

for (let i = 0; i < ismlar.length; i++) {
  console.log(ismlar[i])
}



const ismlar = ['ahror', 'sardor', 'doniyor', 'farxod']

ismlar.forEach(function (ism) {
  const newIsm = ism.charAt().toUpperCase() + ism.slice(1)
  console.log(newIsm)
})




const ismlar = ['ahror', 'sardor', 'doniyor', 'farxod']
const newIsmlar = []

ismlar.forEach(function (ism, i) {
  const newIsm = ism.charAt().toUpperCase() + ism.slice(1).toLowerCase() + 'bek'
  newIsmlar.push(newIsm)
  console.log(newIsm, i)
})
console.log(newIsmlar)


const ismlar = ['ahror', 'sardor', 'doniyor', 'farxod']
const newIsmlar = []

ismlar.forEach(function (ism) {
  const newIsm = ism.charAt().toUpperCase() + ism.slice(1).toLowerCase() + 'bek'
  newIsmlar.push(newIsm)
  console.log(newIsmlar)
})