const lijst = document.querySelector("#projecten-lijst");
const melding = document.querySelector("#projecten-melding");
const sjabloon = document.querySelector("#project-kaart");

fetch("json/projecten.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP-fout ${response.status}`);
    }

    return response.json();
  })
  .then((projecten) => {
    if (projecten.length === 0) {
      melding.textContent = "Er staan momenteel geen projecten online.";
      return;
    }

    for (const project of projecten) {
      const kaart = sjabloon.content.cloneNode(true);
      const afbeelding = kaart.querySelector("img");

      afbeelding.src = project.afbeelding;
      afbeelding.alt = project.alt;
      kaart.querySelector("h2").textContent = project.titel;
      kaart.querySelector("p").textContent = project.samenvatting;
      kaart.querySelector("a").href = project.link;

      lijst.append(kaart);
    }

    melding.textContent = "";
  })
  .catch((fout) => {
    melding.textContent = "De projecten konden niet worden geladen.";
    console.error(fout);
  });