const content = document.querySelector('p');

console.log(content.classList);
content.classList.add('success');
content.classList.remove('success');
content.classList.add('error');

    

const paragraphs = document.querySelectorAll('p');

paragraphs.forEach(p => {
    if (p.textContent.includes('error')) {
        p.classList.add('error');
    } else if (p.textContent.includes('success')) {
        p.classList.add('success');
    }
});