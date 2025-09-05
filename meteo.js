// script.js
async function rechercherMeteo() {
  const ville = document.getElementById("ville").value;
  const apiKey = "138e97ed82bd49188ce115813252807"; // Remplace par ta clé WeatherAPI
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(ville)}&lang=fr`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data && data.location) {
      afficherMeteo(data);
    } else {
      document.getElementById("resultat").innerText = "Ville non trouvée.";
    }
  } catch (error) {
    document.getElementById("resultat").innerText = "Erreur lors de la récupération des données.";
    console.error(error);
  }
  const imageUrl = authorityImages[ville]?.image;
if (imageUrl) {
  document.getElementById("authority-image").innerHTML =
    `<img src="${imageUrl}" alt="Autorité de ${ville}">`;
} else {
  document.getElementById("authority-image").innerHTML =
    `<p>Aucune image disponible pour ${ville}.</p>`;
}

}

function afficherMeteo(data) {
  const { location, current } = data;
  const contenu = `
    <h2>${location.name}, ${location.country}</h2>
    <p class="temp">Température : ${current.temp_c}°C</p>
    <p>Humidité : ${current.humidity}%</p>
    <p>Description : ${current.condition.text}</p>
    <img src="${current.condition.icon}" alt="${current.condition.text}">
  `;
  
  document.getElementById("resultat").innerHTML = contenu;
  

  
  
  

  
}