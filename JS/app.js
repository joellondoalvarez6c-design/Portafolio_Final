const botonTema = document.getElementById("btn-tema");

botonTema.addEventListener("click", function () {
    document.body.classList.toggle("tema-claro");

    if (document.body.classList.contains("tema-claro")) {
        botonTema.textContent = "🌙 Modo oscuro";
    } else {
        botonTema.textContent = "☀️ Modo claro";
    }
});