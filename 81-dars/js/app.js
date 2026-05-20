const form = document.getElementById('form')
const formButton = document.getElementById('form__button')
const user = document.getElementById('user')
const deleteBtn = document.getElementById('delete__btn')
const clearBtn = document.getElementById('clear__button')

clearBtn.addEventListener('click', (e) => {
  e.preventDefault()
  user.innerHTML = ''
  clearBtn.classList.add('hidden')
})


const updateUI = (data) => {
    user.innerHTML = ''
    data.forEach((item) => {
        console.log(item)
        const { gender, name, picture, location, dob } = item
    })
}