const getFortune = fortunes => {
    const luckyNumber = Math.floor(Math.random() * 10);
    console.log(fortunes[luckyNumber])
}


module.exports = getFortune