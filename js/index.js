




const apiKey = "d6ca855d3b8c4bd4b3c235040251109";

const searchInput = document.querySelector(".search-bar input");
const days = document.querySelectorAll(".today");

let typingTimer;
const typingDelay = 500; 


window.addEventListener("DOMContentLoaded", () => {
    getWeather("Cairo");
});


searchInput.addEventListener("keyup", () => {
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
        let city = searchInput.value.trim();
        if (city !== "") {
            getWeather(city);
        }
    }, typingDelay);
});


async function getWeather(city) {
    try {
        let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`);

        let data = await response.json();


        data.forecast.forecastday.forEach((dayData, index) => {
            if (!days[index]) return;

            let dayEl = days[index].querySelector(".day");
            let dateEl = days[index].querySelector(".date");
            let locationEl = days[index].querySelector(".location");
            let degreeEl = days[index].querySelector(".num");
            let conditionEl = days[index].querySelector(".weather_deg");
            let iconEl = days[index].querySelector(".forecast-icon img");
            let minTempEl = days[index].querySelector("small");

            
            let dateObj = new Date(dayData.date);
            let options = { weekday: "long" };
            let dayName = dateObj.toLocaleDateString("en-US", options);

            if (dayEl) dayEl.textContent = dayName;
            if (dateEl) dateEl.textContent = dayData.date;
            if (locationEl) locationEl.textContent = data.location.name + ", " + data.location.country;
            if (degreeEl) degreeEl.innerHTML = `${dayData.day.maxtemp_c}<sup>o</sup>C`;
            if (conditionEl) conditionEl.textContent = dayData.day.condition.text;
            if (iconEl) iconEl.src = "https:" + dayData.day.condition.icon;
            if (minTempEl) minTempEl.innerHTML = `${dayData.day.mintemp_c}<sup>o</sup>`;
        });

    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}




let ContactLink = document.getElementById('ContactLink')
let HomeLink = document.getElementById('HomeLink')

let HomePage = document.getElementById('HomePage');
let ContactPage = document.getElementById('ContactPage');

function setActive(link) {
    document.querySelectorAll('.menu .a_st').forEach(a => a.classList.remove('active'));
    link.classList.add('active');
}

window.addEventListener("DOMContentLoaded", () => {
    document.getElementById("HomeLink").classList.add("active");
});


ContactLink.addEventListener('click' , function(e){
    e.preventDefault(); 

    HomePage.classList.add("d-none");

    ContactPage.classList.remove('d-none')

    setActive(ContactLink);
})

HomeLink.addEventListener('click' , function(e){
    e.preventDefault(); 

    HomePage.classList.remove("d-none");

    ContactPage.classList.add('d-none')

    setActive(HomeLink);
})
