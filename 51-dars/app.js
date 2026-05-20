// items.forEach((item) => {
//   item.addEventListener('click', (e) => {
//     // e.target.remove()
//     console.log('CLICKED LI')
//     // e.stopPropagation()
//   })
// })

// ul.addEventListener('click', (e) => {
//   console.log(e.target)
// })

ul.addEventListener('click', (e) => {
  if (e.target.nodeName === 'LI') {
    e.target.remove()
  }
})