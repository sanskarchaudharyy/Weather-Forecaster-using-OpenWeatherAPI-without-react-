document.getElementById('getWeatherBtn').addEventListener('click', () => {
    const city = document.getElementById('cityInput').value;

    fetch(`/weather?city=${city}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log(data); 
            const weatherResult = document.getElementById('weatherResult');
            document.getElementById('weatherResult').innerHTML = `
                <h2>${data.location.name}</h2>
                <img class="weather-icon" src="https:${data.current.condition.icon}" alt="Weather Icon">
                <p>Temperature: ${data.current.temp_c}°C</p>
                <p>Condition: ${data.current.condition.text}</p>
                <p>Humidity: ${data.current.humidity}%</p>
                <p>Wind Speed: ${data.current.wind_kph} km/h</p>
            `;
            weatherResult.classList.add('show');
        })
        .catch(err => {
            console.error(err);
            document.getElementById('weatherResult').innerText = 'Error fetching weather';
        });
});
