const API = "3987fb1a3d3b92f643d9c5034117626a";
let unit = "metric";
let lastCity = localStorage.getItem("city");

if (lastCity) fetchWeather(lastCity);

function searchCity() {
    const city = document.getElementById("cityInput").value;
    if (!city) return alert("Enter city");
    fetchWeather(city);
    localStorage.setItem("city", city);
}

function getLocation() {
    navigator.geolocation.getCurrentPosition(pos => {
        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&units=${unit}&appid=${API}`)
        .then(res => res.json())
        .then(data => displayWeather(data));
    });
}

function fetchWeather(city) {
    showLoader(true);
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${API}`)
    .then(res => res.json())
    .then(data => {
        displayWeather(data);
        fetchForecast(data.coord.lat, data.coord.lon);
    })
    .catch(() => alert("City not found"))
    .finally(() => showLoader(false));
}

function displayWeather(data) {
    document.getElementById("city").innerText = `${data.name}, ${data.sys.country}`;
    document.getElementById("temp").innerText = `${Math.round(data.main.temp)}°`;
    document.getElementById("desc").innerText = data.weather[0].description;
    document.getElementById("details").innerText =
        `Humidity: ${data.main.humidity}% | Wind: ${data.wind.speed}`;
    document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

function fetchForecast(lat, lon) {
    fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${API}`)
    .then(res => res.json())
    .then(data => {
        const forecast = document.getElementById("forecast");
        forecast.innerHTML = "";
        for (let i = 0; i < data.list.length; i += 8) {
            const d = data.list[i];
            forecast.innerHTML += `
                <div class="day">
                    <p>${new Date(d.dt_txt).toDateString().slice(0,3)}</p>
                    <img src="https://openweathermap.org/img/wn/${d.weather[0].icon}.png">
                    <p>${Math.round(d.main.temp)}°</p>
                </div>`;
        }
    });
}

function toggleUnit() {
    unit = unit === "metric" ? "imperial" : "metric";
    if (lastCity) fetchWeather(lastCity);
}

function showLoader(state) {
    document.getElementById("loader").style.display = state ? "block" : "none";
}

document.getElementById("themeBtn").onclick = () =>
    document.body.classList.toggle("dark");
