const ism = '!@#Ahror1998';

const regEX = /^[a-zA-Z0-9]{6,12}$/;
const result = ism.search(regEX);
console.log(result);


const signupForm = document.querySelector('#signup-form');
const message = document.querySelector('.message');

// Regulyar ifoda: 6 tadan 12 tagacha belgi, faqat harf va raqamlar
const regEX = /^[a-zA-Z0-9]{6,12}$/;

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputVal = signupForm.username.value;
    if (regEX.test(inputVal)) {
        message.textContent = "Ma'lumot to'g'ri kiritildi";
        message.style.color = "green";
    } else {
        message.textContent = "Kiritilyotgan ma'lumot 6 va 12 orasida bo'lishi kerak. Shuningdek kichik va katta lotin harflaridan iborat bo'lishi zarur. Raqamlar ham ishtirok etishi mumk in.";
    }
})


// Live feedback
// Complexity is 3 Everything is cool!
signupForm.username.addEventListener('keyup', (e) => {
    if (regEX.test(e.target.value)) {
        signupForm.username.setAttribute('class', 'success')
    } else {
        signupForm.username.setAttribute('class', 'error')
    }
})
