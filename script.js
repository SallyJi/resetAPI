const apiKey = 'c4f7ccce6fb84c419b4152204261406';

const weatherButton = document.querySelector('#weatherButton');
const citySelect = document.querySelector('#citySelect');
const weatherResult = document.querySelector('#weatherResult');

weatherButton.addEventListener('click', function () {
  const selectedCity = citySelect.value;
  getWeather(selectedCity);
});

async function getWeather(city) {
  weatherResult.innerHTML = '<p>Loading weather data...</p>';

  const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (data.error) {
      weatherResult.innerHTML = `
        <p class="error-message">Sorry, weather data could not be found. Please try another city.</p>
      `;
      return;
    }

    const moodMessage = getWeatherMood(data.current.condition.text);

    weatherResult.innerHTML = `
      <div class="weather-header">
        <div>
          <h2>${data.location.name}</h2>
          <p class="country">${data.location.country}</p>
        </div>
        <img 
          class="weather-icon" 
          src="https:${data.current.condition.icon}" 
          alt="${data.current.condition.text}"
        >
      </div>

      <div class="temperature">${data.current.temp_c}°C</div>

      <p class="condition">${data.current.condition.text}</p>

      <div class="weather-details">
        <p><strong>Feels like:</strong> ${data.current.feelslike_c}°C</p>
        <p><strong>Humidity:</strong> ${data.current.humidity}%</p>
        <p><strong>Wind:</strong> ${data.current.wind_kph} km/h</p>
      </div>

      <p class="mood-message">${moodMessage}</p>
    `;
  } catch (error) {
    weatherResult.innerHTML = `
      <p class="error-message">Sorry, something went wrong. Please try again later.</p>
    `;

    console.log(error);
  }
}

function getWeatherMood(conditionText) {
  const condition = conditionText.toLowerCase();

  if (condition.includes('sunny') || condition.includes('clear')) {
    return 'A bright day outside. Perfect for a walk.';
  } else if (condition.includes('rain') || condition.includes('drizzle')) {
    return 'Looks rainy. Bringing an umbrella would be a good idea.';
  } else if (condition.includes('snow')) {
    return 'Snowy weather today. Stay warm and take it slow.';
  } else if (condition.includes('cloud') || condition.includes('overcast')) {
    return 'A soft cloudy day. Good weather for a calm indoor plan.';
  } else if (condition.includes('mist') || condition.includes('fog')) {
    return 'Visibility may be low. Take your time if you are going outside.';
  } else {
    return 'Check the weather before heading out.';
  }
}