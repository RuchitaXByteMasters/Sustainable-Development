// js/dashboard.js

document.addEventListener('DOMContentLoaded', () => {
    // Only run if the dashboard elements exist
    const dashTemp = document.getElementById('dash-temp');
    const dashAqi = document.getElementById('dash-aqi');

    if(dashTemp && dashAqi) {
        
        const loadDashboardData = (lat, lon) => {
            // Default to Amaravati, India if no coordinates provided
            const finalLat = lat || 20.9320;
            const finalLon = lon || 77.7523;

            // Direct API endpoints (No backend needed! Perfect for Vercel)
            var weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + finalLat + "&longitude=" + finalLon + "&current_weather=true";
            var aqiUrl = "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=" + finalLat + "&longitude=" + finalLon + "&current=us_aqi";
            // Fetch both APIs simultaneously
            Promise.all([
                fetch(weatherUrl).then(res => res.json()),
                fetch(aqiUrl).then(res => res.json())
            ])
            .then(([weatherData, aqiData]) => {
                if (weatherData.current_weather && aqiData.current) {
                    // Update Temperature
                    dashTemp.innerText = ${Math.round(weatherData.current_weather.temperature)}°C;
                    
                    // Update AQI
                    const aqiVal = Math.round(aqiData.current.us_aqi);
                    dashAqi.innerText = aqiVal;
                    
                    // Optional: color code AQI based on value
                    const aqiElement = dashAqi.parentElement;
                    if(aqiVal <= 50) {
                        aqiElement.style.borderLeft = '4px solid #66BB6A'; // Good
                    } else if(aqiVal <= 100) {
                        aqiElement.style.borderLeft = '4px solid #FFCA28'; // Moderate
                    } else {
                        aqiElement.style.borderLeft = '4px solid #EF5350'; // Unhealthy
                    }
                } else {
                    throw new Error("Invalid API structure");
                }
            })
            .catch(error => {
                console.error("API error directly fetching:", error);
                dashTemp.innerText = "N/A";
                dashAqi.innerText = "N/A";
            });
        };

        // Check for Geolocation permission
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Allowed: Load with user coords
                    loadDashboardData(position.coords.latitude, position.coords.longitude);
                },
                (error) => {
                    // Denied/Failed: Load with default coords
                    console.log("Geolocation denied. Using default location.");
                    loadDashboardData();
                }
            );
        } else {
            // Not supported: Load with default
            loadDashboardData();
        }
    }
});
