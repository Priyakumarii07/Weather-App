const apiKey = "0a3d3358ae57c00c07977b85ab25b22c";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");
const weatherInfo = document.getElementById("weatherInfo");

function formatCityName(name) {
  return name
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

searchBtn.addEventListener("click", () => {
  let city = cityInput.value.trim();
  if (city) {
    city = formatCityName(city);
    fetchWeather(city);
  }
});

async function fetchWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherInfo.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

function displayWeather(data) {
  const { name, main, weather } = data;
  weatherInfo.innerHTML = `
    <h2>${name}</h2>
    <p>🌡️ Temperature: ${main.temp}°C</p>
    <p>💧 Humidity: ${main.humidity}%</p>
    <p>☁️ Condition: ${weather[0].description}</p>
  `;
}
