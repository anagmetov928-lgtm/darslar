const ul = document.querySelector('ul')
// ul.remove()

const button = document.querySelector('button')

button.addEventListener('click', () => {
  // ul.innerHTML += '<li>Something new text 😋</li>'

  // js da element yaratish
  const li = document.createElement('li')
  li.textContent = 'Something new text 😋'
  ul.prepend(li)
})

const items = document.querySelectorAll('li')


items.forEach((item) => {
  item.addEventListener('click', (e) => {
    e.target.remove()
  })
})