const apiKey = "29b2ea0410177491952fc715a0ba0152"; // Your API key

// Add enter key support
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        getWeather();
    }
}

async function getWeather() {
    const cityInput = document.getElementById("city");
    const city = cityInput.value.trim();
    const tempDiv = document.getElementById("temp-div");
    const weatherInfo = document.getElementById("weather-info");
    const hourlyForecast = document.getElementById("hourly-forecast");

    // Clear previous results
    tempDiv.innerHTML = "";
    weatherInfo.innerHTML = "";
    hourlyForecast.innerHTML = "";

    if (city === "") {
        weatherInfo.innerHTML = "<p style='color: #ff6b6b;'>⚠️ Please enter a city name.</p>";
        return;
    }

    // Show loading state
    weatherInfo.innerHTML = "<p>🔄 Loading weather data...</p>";

    try {
        const encodedCity = encodeURIComponent(city);
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error("Invalid API key. Please check your API key.");
            } else if (response.status === 404) {
                throw new Error("City not found. Please check the city name.");
            } else {
                throw new Error(`Error: ${response.status}. Please try again.`);
            }
        }

        const data = await response.json();

        // Display weather data
        tempDiv.innerHTML = `
            <h3>📍 ${data.name}, ${data.sys.country}</h3>
            <p style="font-size: 48px; margin: 10px 0;">🌡️ ${Math.round(data.main.temp)}°C</p>
        `;

        const weatherIcon = getWeatherIcon(data.weather[0].main);
        
        weatherInfo.innerHTML = `
            <p>${weatherIcon} <strong>${capitalizeFirstLetter(data.weather[0].description)}</strong></p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>🌬️ Wind Speed: ${(data.wind.speed * 3.6).toFixed(1)} km/h</p>
            <p>📈 High: ${Math.round(data.main.temp_max)}°C | 📉 Low: ${Math.round(data.main.temp_min)}°C</p>
            <p>🎯 Feels like: ${Math.round(data.main.feels_like)}°C</p>
        `;

        // Optional: Add a success message in hourly forecast
        hourlyForecast.innerHTML = `<p>✅ Weather data updated for ${data.name}!</p>`;

    } catch (error) {
        console.error("Error fetching weather:", error);
        weatherInfo.innerHTML = `<p style="color: #ff6b6b;">❌ Error: ${error.message}</p>`;
        hourlyForecast.innerHTML = "<p style='color: #ffd93d;'>💡 Tip: Try checking the city name spelling.</p>";
    }
}

// Helper functions
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function getWeatherIcon(weatherMain) {
    const icons = {
        Thunderstorm: "⛈️",
        Drizzle: "🌧️",
        Rain: "🌧️",
        Snow: "❄️",
        Mist: "🌫️",
        Smoke: "💨",
        Haze: "🌫️",
        Dust: "💨",
        Fog: "🌫️",
        Sand: "💨",
        Ash: "🌋",
        Squall: "💨",
        Tornado: "🌪️",
        Clear: "☀️",
        Clouds: "☁️"
    };
    return icons[weatherMain] || "🌤️";
}