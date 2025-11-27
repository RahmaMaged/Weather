getWeatherData("Cairo");

const inputValue = document.getElementById("search");

inputValue.addEventListener("input", function () {
  var city = inputValue.value;

  getWeatherData(city);
});

var cityName;

var day1;
var date1;
var cityDegree1;
var weatherCondition1;
var weatherIcon1;

var day2;
var date2;
var cityDegree2;
var weatherCondition2;
var weatherIcon2;

var day3;
var date3;
var cityDegree3;
var weatherCondition3;
var weatherIcon3;

const weekday = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

async function getWeatherData(city) {
  var result = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=ddcec529c3fd4596a9e153610252511&q=${city}&days=3`
  );
  var data = await result.json();
  cityName = data.location.name;

  date1 = new Date(data.forecast.forecastday[0].date);
  day1 = weekday[date1.getDay()];
  date1 = data.forecast.forecastday[0].date;
  cityDegree1 = data.forecast.forecastday[0].day.avgtemp_c;
  weatherCondition1 = data.forecast.forecastday[0].day.condition.text;
  weatherIcon1 = "https:" + data.forecast.forecastday[0].day.condition.icon;

  date2 = new Date(data.forecast.forecastday[1].date);
  day2 = weekday[date2.getDay()];
  date2 = data.forecast.forecastday[1].date;
  cityDegree2 = data.forecast.forecastday[1].day.avgtemp_c;
  weatherCondition2 = data.forecast.forecastday[1].day.condition.text;
  weatherIcon2 = "https:" + data.forecast.forecastday[1].day.condition.icon;

  date3 = new Date(data.forecast.forecastday[2].date);
  day3 = weekday[date3.getDay()];
  date3 = data.forecast.forecastday[2].date;
  cityDegree3 = data.forecast.forecastday[2].day.avgtemp_c;
  weatherCondition3 = data.forecast.forecastday[2].day.condition.text;
  weatherIcon3 = "https:" + data.forecast.forecastday[2].day.condition.icon;

  display();
}

function display() {
  var cartona = ``;

  cartona += ` <div class="col-lg-4 first text-white p-3">
            <div class="header d-flex justify-content-between">
              <p class="day">${day1}</p>
              <p class="date">${date1}</p>
            </div>
            <div class="content">
              <p class="location">${cityName}</p>
              <p class="degree fw-bolder">${cityDegree1}C</p>
              <span class="weather-icon"><img src="${weatherIcon1}" alt="" class="d-block"></span>
              <p class="weather-text">${weatherCondition1}</p>
              <span class="mx-2"
                ><img src="./images/icon-umberella.png" alt="" /> 20%</span
              >
              <span class="mx-2">
                <img src="./images/icon-wind.png" alt="" /> 18Km/h
              </span>
              <span class="mx-2">
                <img src="./images/icon-compass.png" alt="" /> East
              </span>
            </div>
          </div>

          <div class="col-lg-4 second text-white p-3">
            <div class="header d-flex justify-content-between">
              <p class="day">${day2}</p>
              <p class="date">${date2}</p>
            </div>
            <div class="content">
              <p class="location">${cityName}</p>
              <p class="degree fw-bolder">${cityDegree2}C</p>
              <span class="weather-icon"><img src="${weatherIcon2}" alt="" class="d-block"></span>
              <p class="weather-text">${weatherCondition2}</p>
              <span class="mx-2"
                ><img src="./images/icon-umberella.png" alt="" /> 20%</span
              >
              <span class="mx-2">
                <img src="./images/icon-wind.png" alt="" /> 18Km/h
              </span>
              <span class="mx-2">
                <img src="./images/icon-compass.png" alt="" /> East
              </span>
            </div>
          </div>
          <div class="col-lg-4 third text-white p-3">
            <div class="header d-flex justify-content-between">
              <p class="day">${day3}</p>
              <p class="date">${date3}</p>
            </div>
            <div class="content">
              <p class="location">${cityName}</p>
              <p class="degree fw-bolder">${cityDegree3}C</p>
              <span class="weather-icon"><img src="${weatherIcon3}" alt="" class="d-block"></span>
              <p class="weather-text">${weatherCondition3}</p>
              <span class="mx-2"
                ><img src="./images/icon-umberella.png" alt="" /> 20%</span
              >
              <span class="mx-2">
                <img src="./images/icon-wind.png" alt="" /> 18Km/h
              </span>
              <span class="mx-2">
                <img src="./images/icon-compass.png" alt="" /> East
              </span>
            </div>
          </div>`;

  document.getElementById("row").innerHTML = cartona;
}
