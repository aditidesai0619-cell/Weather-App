function getWeatherEmoji(description) {
    if (description.includes("clear")) return "☀️";
    if (description.includes("cloud")) return "☁️";
    if (description.includes("rain")) return "🌧️";
    if (description.includes("snow")) return "❄️";
    if (description.includes("thunder")) return "⛈️";
    if (description.includes("mist")) return "🌫️";
    if (description.includes("haze")) return "🌫️";
    if (description.includes("smoke")) return "🌫️";
    if (description.includes("drizzle")) return "🌦️";
    return "🌸";
}

document.getElementById('getWeatherBtn').addEventListener('click', function () {
    console.log("Button clicked!");

    const city = document.getElementById('cityInput').value;
    const apiKey = '544b869807476ae204f729730139943c';

    if (city) {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('City not found');
                }
                return response.json();
            })
            .then(data => {
                console.log(data);

                document.getElementById('cityName').textContent =
                    `${data.name}, ${data.sys.country}`;

                document.getElementById('temperature').textContent =
                    `${Math.round(data.main.temp)}°C`;

                document.getElementById('weatherDescription').textContent =
                    data.weather[0].description;

                document.getElementById('humidity').textContent =
                    `${data.main.humidity}%`;

                document.getElementById('wind').textContent =
                    `${data.wind.speed} km/h`;

                document.getElementById('feelsLike').textContent =
                    `${Math.round(data.main.feels_like)}°C`;

                // emoji instead of image
                document.getElementById('weatherIcon').textContent =
                    getWeatherEmoji(data.weather[0].description);
            })
            .catch(error => {
                console.error(error);
                alert('City not found or API error');
            });
    } else {
        alert('Please enter a city name');
    }
});