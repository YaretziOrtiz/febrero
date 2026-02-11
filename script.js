const noBtn = document.getElementById("no");
const buttons = document.querySelector(".buttons");

noBtn.addEventListener("mouseover", moverNo);
noBtn.addEventListener("touchstart", moverNo); // para celular 😏

function moverNo() {
    const maxX = buttons.offsetWidth / 2 - 60;
    const maxY = 20;

    const x = Math.random() * maxX * 2 - maxX;
    const y = Math.random() * maxY * 2 - maxY;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function irASi() {
    window.location.href = "si.html";
}
