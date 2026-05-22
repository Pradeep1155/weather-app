async function getWeather(){

    const city =
    document.getElementById("city").value;

    const apiKey =
    "d8dd42b2fbe525c021a7054965df3873";

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response =
    await fetch(url);

    const data =
    await response.json();

    document.getElementById("cityName").innerHTML =
    data.name;

    document.getElementById("temp").innerHTML =
    "Temperature: " + data.main.temp + " °C";

    document.getElementById("condition").innerHTML =
    "Weather: " + data.weather[0].main;
}
