function calcAge(birhtYear, firstName) {
    const age = 2022 - birhtYear
    console.log(`${firstName} siz ${age} yoshga kirdiz.`)
    return age
}

const age = calcAge(1998, 'Akhror')