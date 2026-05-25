console.log("Sally face!")

const quadrado = document.querySelector('.container');
const botaum = document.querySelector('.botaum')

console.log(quadrado);

quadrado.textContent = "Texto inserido pelo JavaScript";

function mudarCor() {
    quadrado.style.backroundColor = "blue";
}

botaum.addEventListener('click', mudarCor);