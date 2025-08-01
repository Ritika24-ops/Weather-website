// API Key - Replace with your OpenWeatherMap API key
const API_KEY = '1c772d4adeef1b6f36426795902c3e93';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?q=delhi&appid=1c772d4adeef1b6f36426795902c3e93';

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const locationBtn = document.getElementById('location-btn');
const cityName = document.getElementById('city-name');
const country = document.getElementById('country');
const dateTime = document.getElementById('date-time');
const temp = document.getElementById('temp');
const weatherDesc = document.getElementById('weather-desc');
const feelsLike = document.getElementById('feels-like');
const weatherIcon = document.getElementById('weather-icon');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const pressure = document.getElementById('pressure');
const errorMessage = document.getElementById('error-message');
const loading = document.getElementById('loading');

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeatherByCity(city);
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeatherByCity(city);
        }
    }
});

locationBtn.addEventListener('click', getLocationWeather);

// Initialize with default city
window.addEventListener('load', () => {
    fetchWeatherByCity('London');
});

// Fetch weather by city name
async function fetchWeatherByCity(city) {
    showLoading();
    hideError();
    
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError();
    } finally {
        hideLoading();
    }
}

// Get weather by current location
function getLocationWeather() {
    showLoading();
    hideError();
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    const response = await fetch(
                        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
                    );
                    
                    if (!response.ok) {
                        throw new Error('Location not found');
                    }
                    
                    const data = await response.json();
                    displayWeather(data);
                } catch (error) {
                    showError();
                } finally {
                    hideLoading();
                }
            },
            (error) => {
                showError();
                hideLoading();
                console.error('Geolocation error:', error);
            }
        );
    } else {
        showError();
        hideLoading();
        alert('Geolocation is not supported by your browser');
    }
}

// Display weather data
function displayWeather(data) {
    cityName.textContent = data.name;
    country.textContent = data.sys.country;
    
    // Update date and time
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    dateTime.textContent = now.toLocaleDateString('en-US', options);
    
    temp.textContent = `${Math.round(data.main.temp)}°C`;
    weatherDesc.textContent = data.weather[0].description;
    feelsLike.textContent = `Feels like: ${Math.round(data.main.feels_like)}°C`;
    
    // Weather icon
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    
    // Additional details
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
    pressure.textContent = `${data.main.pressure} hPa`;
    
    // Clear input
    cityInput.value = '';
}

// Helper functions
function showLoading() {
    loading.style.display = 'block';
}

function hideLoading() {
    loading.style.display = 'none';
}

function showError() {
    errorMessage.style.display = 'block';
}

function hideError() {
    errorMessage.style.display = 'none';
}