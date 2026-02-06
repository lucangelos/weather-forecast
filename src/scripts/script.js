const btnPesquisar = document.querySelector('#search');

btnPesquisar.addEventListener("submit", async (event) =>{
    event.preventDefault(); 

    const cityName = document.querySelector("#city_name").value;
    if (!cityName) {
        const containerWeather = document.querySelector('#weather');
        containerWeather.classList.remove('show');
        return showAlert("Você precisa digitar uma cidade...")
    }

    const apiKey = '8a60b2de14f7a17c7a11706b2cfcd87c';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(cityName)}&appid=${apiKey}&units=metric&lang=pt_br`

    const results = await fetch(apiUrl);
    const json = await results.json();

    if(json.cod === 200) {
        showInfo({
            city: json.name,
            country: json.sys.country,
            temp: json.main.temp,
            tempMax: json.main.temp_max,
            tempMin: json.main.temp_min,
            description: json.weather[0].description,
            tempIcon: json.weather[0].icon,
            windSpeed: json.wind.speed,
            humidity: json.main.humidity
        })
    } else {
        const containerWeather = document.querySelector('#weather');
        containerWeather.classList.remove('show');
        showAlert(`Não foi possível localizar
            <img src="src/img/404.svg">
            `);
    }
});

function showInfo(json) {
//Apagando todos os alertas
    showAlert('');

//Mostrando a seção após inserir a cidade
    const containerWeather = document.querySelector('#weather');
    containerWeather.classList.add('show');

//Modificando os elementos dentro da seção junto com a API
    const title = document.querySelector('#title');
    title.innerHTML = `${json.city}, ${json.country}`
    const tempValue = document.querySelector('#temp_value')
    tempValue.innerHTML = `${json.temp.toFixed(0)}<sup>°C</sup>`
    const description = document.querySelector('#temp_description');
    description.innerHTML = `${json.description}`;
    const tempMax = document.querySelector('#temp_max');
    tempMax.innerHTML = `${json.tempMax.toFixed(0)}<sup>°C</sup>`
    const tempMin = document.querySelector('#temp_min');
    tempMin.innerHTML = `${json.tempMin.toFixed(0)}<sup>°C</sup>`
    const humidity = document.querySelector('#humidity')
    humidity.innerHTML = `${json.humidity}%`
    const windSpeed = document.querySelector('#wind')
    wind.innerHTML = `${json.windSpeed} km/h`
    const imgIcon = document.querySelector('#temp_img');
    imgIcon.setAttribute('src', `https://openweathermap.org/img/wn/${json.tempIcon}@2x.png`)
    

}

function showAlert(msg) {
    const alertElement = document.querySelector("#alert");
    alertElement.innerHTML = msg;
}