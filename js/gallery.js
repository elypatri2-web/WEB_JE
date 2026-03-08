 const imagenes = [

    "party.jpg.webp",
    "epstein_trump.jpg.webp",
    "island.jpeg",
    "epstein_alone.jpg.webp",
    "bill_gates.jpg.webp",
    "love.jpeg",
    "michael.jpg.webp"
];

const textos = [
    "Epstein en evento público.",
    "Imagen vinculada a figuras políticas.",
    "Vista aérea de su isla privada.",
    "Epstein solo.",
    "Bill Gates, junto a una mujer",
    "Epstein junto a su mujer, Ghislaine Maxwell.",
    "Epstein junto a Michael Jackson."
];

let index = 0;

const imagen = document.getElementById("imagenGaleria");
const pie = document.getElementById("pieFoto");

document.getElementById("next").addEventListener("click", () => {
    index = (index + 1) % imagenes.length;
    imagen.src = imagenes[index];
    pie.textContent = textos[index];
});

document.getElementById("prev").addEventListener("click", () => {
    index = (index - 1 + imagenes.length) % imagenes.length;
    imagen.src = imagenes[index];
    pie.textContent = textos[index];
});