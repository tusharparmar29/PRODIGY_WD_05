function setLoading(isLoading) {
  const searchBtn = document.querySelector('.search-box button:nth-child(2)');
  const locationBtn = document.querySelector('.search-box button:nth-child(3)');

  searchBtn.disabled = isLoading;
  locationBtn.disabled = isLoading;

  if (isLoading) {
    searchBtn.innerText = "Searching...";
    locationBtn.di;
  } else {
    searchBtn.innerText = "Search";
    locationBtn.innerText = "Use My Location";
  }
}

function getWeatherByCity() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Enter a city name");
    return;
  }

  setLoading(true);

  fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    .then(res => res.json())
    .then(data => {
      if (!data.results) {
        setLoading(false);
        alert("City not found");
        return;
      }

      const lat = data.results[0].latitude;
      const lon = data.results[0].longitude;
      const name = data.results[0].name;
      const country = data.results[0].country;

      getWeather(lat, lon, name, country);
    });
}

function getWeatherByLocation() {
  if (!navigator.geolocation) {
    alert("Location not supported");
    return;
  }

  setLoading(true);

  navigator.geolocation.getCurrentPosition(position => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    getWeather(lat, lon, "Your Location", "");
  });
}

function getWeather(lat, lon, name, country) {
  fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
  )
    .then(res => res.json())
    .then(data => {
      const temp = data.current_weather.temperature;
      const wind = data.current_weather.windspeed;

      document.getElementById("location").innerText =
        name + (country ? ", " + country : "");
      document.getElementById("temperature").innerText = temp + "°C";
      document.getElementById("condition").innerText = "Live Weather";
      document.getElementById("details").innerText =
        `Wind Speed: ${wind} km/h`;
      document.getElementById("icon").src =
        "https://cdn-icons-png.flaticon.com/512/869/869869.png";

      setLoading(false);
    })
    .catch(() => {
      setLoading(false);
      alert("Weather fetch failed");
    });
}
