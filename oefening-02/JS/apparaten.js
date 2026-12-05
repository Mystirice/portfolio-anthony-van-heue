const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");
fetch("json/apparaten.json")
.then(response => {
if (response.ok) {
return response.json();
} else {
return Promise.reject(response.status);
}
})
.then(data => {
if (data.apparaten.length === 0) {
melding.textContent = "Er zijn nog geen apparaten.";
return;
}
melding.textContent = "";
for (const apparaat of data.apparaten) {
const kaartje = sjabloon.content.cloneNode(true);
kaartje.querySelector('[data-veld="naam"]').textContent = apparaat.naam;
kaartje.querySelector('[data-veld="type"]').textContent = apparaat.type;
kaartje.querySelector('[data-veld="ip"]').textContent = apparaat.ip;
kaartje.querySelector('[data-veld="beschrijving"]').textContent =
apparaat.beschrijving;
lijst.append(kaartje);
}
})
.catch(fout => {
melding.textContent = "De apparaten konden niet worden geladen. Probeer het later opnieuw.";
console.error("Fout bij het ophalen: " + fout);
});


