const sayHello = function (name) {
  console.log(`Hayrili kun ${name}`)
}

sayHello('Behruz')


const sayHello = function (name ,day) {
  console.log(`Hayrili kun${day} ${name}`)
}

sayHello('Behruz', 'tong')

const sayHello = function (name ,day = 'kech') {
  console.log(`Hayrili kun${day} ${name}`)
}

sayHello('Behruz')