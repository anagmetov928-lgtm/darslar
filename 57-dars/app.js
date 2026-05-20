document.addEventListener('keyup', (e) => {
    console.log('Code', e.code)
    console.log('Key', e.key)
    console.log('keyCode', e.keyCode)
})




document.addEventListener('keyup', (e) => {
    if (e.key === 'm' && e.ctrlKey) {
        console.log('GOOOL !!!');
    }
    console.log('Code:', e.code);
    console.log('Key:', e.key);
    console.log('keyCode:', e.keyCode);
});