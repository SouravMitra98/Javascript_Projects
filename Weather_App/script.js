const apiKey = "7158a6b7bea7684aaac69afe712a6e2d";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchButton");
const weatherIcon = document.querySelector(".weather-icon")
async function checkWeather(city) {
                    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
                    if (response.status == 404) {
                        document.querySelector(".error").style.display = "block";
                        document.querySelector(".weather").style.display = "none";
                        return;
                    }
                    else{
                        var data = await response.json();
                    
                    document.querySelector(".city").textContent = data.name;
                    document.querySelector(".temp").textContent = Math.round(data.main.temp) + " °C";
                    document.querySelector(".feels_like").textContent = "feels-like "+ Math.round(data.main.feels_like) + " °C";
                    document.querySelector(".humidity").textContent = data.main.humidity + " %";
                    document.querySelector(".wind").textContent = data.wind.speed + " km/h";

                    console.log(data);

                    if(data.weather[0].main =="Clouds"){
                        weatherIcon.src="images/clouds.png";
                    }
                    else if(data.weather[0].main =="Clear"){
                        weatherIcon.src="images/clear.png";
                    }
                    else if(data.weather[0].main =="Rain"){
                        weatherIcon.src="images/rain.png";
                    }
                    else if(data.weather[0].main =="Drizzle"){
                        weatherIcon.src="images/drizzle.png";
                    }
                    else if(data.weather[0].main =="Mist"){
                        weatherIcon.src="images/mist.png";
                    }
                    else if(data.weather[0].main =="Snow"){
                        weatherIcon.src="images/snow.png";
                    }

                    document.querySelector(".weather").style.display = "block";
                    document.querySelector(".error").style.display = "none";
                }

         }
                    

searchBtn.addEventListener("click",()=>
{
    checkWeather(searchBox.value);
})

checkWeather(city);