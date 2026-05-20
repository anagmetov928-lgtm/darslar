// textContent
const title = document.getElementById('title')
title.textContent += ' New Text'

const listItem = document.querySelectorAll('.list-item')
listItem.forEach((item) => {
    item.textContent += ' darslari'
})


// innerHTML
const title = document.getElementById('title')
title.innerHTML = '<i>new Text HTML</i>'

const names = ['Axror', 'Sardor', 'Doniyor']
const ol = document.querySelector('ol')
names.forEach((name) => {
    ol.innerHTML += `<li>${name}</li>`
})