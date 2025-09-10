function beberPocao(tipo) {
    if (tipo === "vermelha") {
        alert("Você recuperou sua vida!");
    }
    else if (tipo === 'azul') {
        alert("Você restaurou sua mana!");
    }
    else {
        alert("Oh não! Era veneno! Game Over.");
    }
}