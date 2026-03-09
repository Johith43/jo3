function WeatherApp() {

    this.apiKey = "YOUR_API_KEY";

    this.cityInput = document.getElementById("cityInput");
    this.searchBtn = document.getElementById("searchBtn");

    this.currentDiv = document.getElementById("currentWeather");
    this.forecastDiv = document.getElementById("forecast");
    this.recentDiv = document.getElementById("recent");

    this.searchBtn.addEventListener(
        "click",
        this.searchWeather.bind(this)
    );

    this.loadLastCity();
    this.showRecent();
}


// SEARCH
WeatherApp.prototype.searchWeather = function () {

    const city = this.cityInput.value;

    if (!city) return;

    this.saveCity(city);

    const weatherURL =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`;

    const forecastURL =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`;

    Promise.all([
        fetch(weatherURL),
        fetch(forecastURL)
    ])
    .then(res => Promise.all(res.map(r => r.json())))
    .then(data => {

        this.showCurrent(data[0]);
        this.showForecast(data[1]);

    });
};



// CURRENT
WeatherApp.prototype.showCurrent = function (data) {

    this.currentDiv.innerHTML = `
        <h3>${data.name}</h3>
        <p>${data.main.temp} °C</p>
        <p>${data.weather[0].description}</p>
    `;
};



// FORECAST
WeatherApp.prototype.showForecast = function (data) {

    this.forecastDiv.innerHTML = "";

    for (let i = 0; i < data.list.length; i += 8) {

        const day = data.list[i];

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <p>${day.dt_txt.split(" ")[0]}</p>
            <p>${day.main.temp} °C</p>
            <p>${day.weather[0].description}</p>
        `;

        this.forecastDiv.appendChild(card);
    }
};



// SAVE CITY
WeatherApp.prototype.saveCity = function (city) {

    localStorage.setItem("lastCity", city);

    let list = JSON.parse(localStorage.getItem("recent")) || [];

    if (!list.includes(city)) {
        list.push(city);
    }

    localStorage.setItem("recent", JSON.stringify(list));

    this.showRecent();
};



// SHOW RECENT
WeatherApp.prototype.showRecent = function () {

    this.recentDiv.innerHTML = "";

    let list = JSON.parse(localStorage.getItem("recent")) || [];

    list.forEach(city => {

        const btn = document.createElement("button");

        btn.textContent = city;

        btn.addEventListener(
            "click",
            () => {
                this.cityInput.value = city;
                this.searchWeather();
            }
        );

        this.recentDiv.appendChild(btn);
    });
};



// LOAD LAST CITY
WeatherApp.prototype.loadLastCity = function () {

    let city = localStorage.getItem("lastCity");

    if (city) {

        this.cityInput.value = city;
        this.searchWeather();

    }
};



// START
new WeatherApp();