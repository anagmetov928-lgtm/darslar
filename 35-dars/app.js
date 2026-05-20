const myFunc = (callbackFunc) => {
  let number = 50
  callbackFunc(number)
}

myFunc(function (value) {
  console.log(value)
})