const apiKey = "a7b358d44da876f58f759c918392cd8d"; // Get one for free from https://openweathermap.org/api

document.getElementById("search-btn").addEventListener("click", getWeather);

function getWeather() {
  const city = document.getElementById("city-input").value.trim();
  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then(data => {
      showWeather(data);
    })
    .catch(error => {
      document.getElementById("weather-info").innerHTML = `<p>${error.message}</p>`;
    });
}

function showWeather(data) {
  const weatherDiv = document.getElementById("weather-info");
  const { name } = data;
  const { temp, humidity } = data.main;
  const { description, icon } = data.weather[0];

  weatherDiv.innerHTML = `
    <h2>${name}</h2>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}" />
    <p><strong>${temp.toFixed(1)}°C</strong></p>
    <p>${description.charAt(0).toUpperCase() + description.slice(1)}</p>
    <p>Humidity: ${humidity}%</p>
  `;
}
