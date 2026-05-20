// 1 - mashq
const myArray = [[false, true], [1, 2], 99, 'yaxshi']

// for
for (let i = 0; i < myArray.length; i++) {
    if (typeof myArray[i] == 'string') {
        console.log('String index:', i)
    }
}

myArray.forEach((item, i) => {
    if (typeof item == 'string') {
        console.log('String index:', i)
    }
})


// 2 - mashq
const data = [[1, 2, 3], 'qizil', [4, 5, 6], true, false]
const newData = []

data.forEach((item) => {
    const res = Array.isArray(item)
    if (res) {
        item.forEach((num) => {
            newData.push(num)
        })
    }
})

console.log(newData)


// 3 - mashq
const checkData = [null, 'false', 0, 99, false, undefined, '', NaN, '0']
const falsey = []

checkData.forEach((item) => {
    if (!item) {
        falsey.push(item)
    }
})

console.log(falsey)

// 4 - mashq
const word = 'samarqand'
const splitWord = word.split('').reverse()
let newWord = ''

for (let i = 0; i < splitWord.length; i++) {
    newWord += splitWord[i]
}

console.log(newWord)

// 5 - mashq
const word = 'AsSSalamu AlAyKUM YaxShimisiz'
const splitWord = word.split(' ')
let newWord = ''

splitWord.forEach((item) => {
    const boshi = item.charAt().toLowerCase()
    const davomi = item.slice(1).toUpperCase()

    newWord += ' ' + boshi + davomi
})

console.log(newWord.trimStart())

// 6 - mashq
const numbers = [-1, 87, 4, 3.1, -5.5, Infinity, 0, 1, 2, 0.9]
let naturalNumber = 0

numbers.forEach((num) => {
  if (num >= 0.0 && Math.floor(num) === num && num !== Infinity && num !== 0) {
    naturalNumber += num
  }
})

console.log(naturalNumber)

// 7 - mashq
const types = [21.1, 'Roziya', 'array', ['I am array'], null, true, 214]

const newTypes = []

types.forEach((type) => {
  newTypes.push(typeof type)
})

console.log(newTypes)

// 8 - mashq
const number = [1, 2, 3, 4, 5]
let result = []

number.forEach((num, i) => {
  result.push(num + i)
})

console.log(result)