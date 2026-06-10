async function loadData() {
    try {
        const input = document.getElementById("input").value.toLowerCase();
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`);
const data = await res.json();
const pokemon = data.sprites.front_default;
const imgElement = document.getElementById("img");
imgElement.src = pokemon;
imgElement.style.display = "block";

    }
    catch {

    }
}
