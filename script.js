let apiKey = "7df0f7b0d7e61eec2d6c5e822a9702aa";
let apiUrl = "https://api.openweathermap.org/data/2.5/weather?";

// 1. Select all city information blocks
let cityBlocks = document.querySelectorAll('.city-info');
// for taking input and submit button
let searchInput = document.querySelector('.search-input');
let searchBtn = document.querySelector('.search-btn');

async function checkWeather(cityName, block) {
    try {
        let response = await fetch(apiUrl + `q=${cityName}&appid=${apiKey}&units=metric`);
        let data = await response.json();


        console.log(data)
        // 2. Use the 'block' reference to find elements only INSIDE this specific card
        let cityElement = block.querySelector('.city-name-display');
        let timeElement = block.querySelector('.time-display');
        let tempElement = block.querySelector('.temp-display');
        let weatherIcons = block.querySelector('.weather-icon');



        // according to dry principle and kiss
        // weathterName (--> clear, clouds = data.weather[0].main
        // weatherIcons.src = './resource/${weatherName}.png'
        console.log(data.weather[0].main);
        if (data.weather[0].main === 'Clear') {
            weatherIcons.src = './resource/clear.png';
        }
        else if (data.weather[0].main === 'Clouds') {
            weatherIcons.src = './resource/clouds.png';
        }
        else if (data.weather[0].main === 'Rain') {
            weatherIcons.src = './resource/rain.png';
        }
        else if (data.weather[0].main === 'Drizzle') {
            weatherIcons.src = './resource/drizzle.png';
        }
        else if (data.weather[0].main === 'Mist') {
            weatherIcons.src = './resource/mist.png';
        }

        else if (data.weather[0].main === 'Smoke') {
            weatherIcons.src = './resource/smoke.png';
        }

        // 3. Update the content
        cityElement.innerHTML = data.name;
        timeElement.innerHTML = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        tempElement.innerHTML = Math.round(data.main.temp) + "°";
    } catch (error) {
        console.error("Error fetching weather for " + cityName, error);
    }
}


// for display entered city (i.e. last.html)
async function weather(city) {
    try {
        let response = await fetch(apiUrl + `q=${city}&appid=${apiKey}&units=metric`);
        let data = await response.json();

        if (data.cod === 200) {
            // Update the big display elements
            if (document.querySelector('.gav-name')) document.querySelector('.gav-name').innerText = data.name;
            if (document.querySelector('.temp-no')) document.querySelector('.temp-no').innerText = Math.round(data.main.temp) + "°";

            // Update icons on last.html
            let mainIcon = document.querySelector('.icon img');
            
            console.log(data.weather[0].main)




            if (data.weather[0].main === 'Clear') {
                mainIcon.src = './resource/clear.png';
            }
            else if (data.weather[0].main === 'Clouds') {
                mainIcon.src = './resource/clouds.png';
            }
            else if (data.weather[0].main === 'Rain') {
                mainIcon.src = './resource/rain.png';
            }
            else if (data.weather[0].main === 'Drizzle') {
                mainIcon.src = './resource/drizzle.png';
            }
            else if (data.weather[0].main === 'Mist') {
                mainIcon.src = './resource/mist.png';
            }

            else if (data.weather[0].main === 'Smoke') {
                mainIcon.src = './resource/Smoke.png';
            }

            // Update details
            document.querySelector('.pressure').innerText = data.main.pressure + " hPa";
            document.querySelector('.wind').innerText = data.wind.speed + " m/s";
            document.querySelector('.humidity').innerText = data.main.humidity + "%";
            document.querySelector('.visibility').innerText = (data.visibility / 1000) + " km";
        }
    } catch (error) {
        console.error("Error in detailed view:", error);
    }
}

// 4. Loop through each block and trigger the fetch
cityBlocks.forEach(block => {
    console.log(block)
    let currentCity = block.querySelector('.city-name-display').innerText;

    if (currentCity === 'Banglore') {
        currentCity = 'Bengaluru'
    }


    checkWeather(currentCity, block);
});


if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", function () {
        let city = searchInput.value.trim(); // Now it's safe to read .value

        if (!city) {
            alert("Please enter a city name");
            return;
        }

        localStorage.setItem('searchCity', city);
        window.location.href = 'last.html';
    });
}


// Safe guard: only log search input if it exists (not present on last.html)
if (searchInput) {
    console.log(searchInput.value);
}


let cityToFetch = localStorage.getItem('searchCity');
if (cityToFetch && document.querySelector('.pressure')) {
    weather(cityToFetch);
}

// 6. Back Button Logic (using your existing img in .nav)
const backBtn = document.querySelector('.nav img');
if (backBtn) {
    backBtn.style.cursor = "pointer";
    backBtn.addEventListener('click', () => {
        window.location.href = 'middle.html';
    });
}

// 7. Refresh Button
const refreshBtn = document.getElementById('btn-reload');
if (refreshBtn) {
    refreshBtn.addEventListener('click', () => location.reload());
}
