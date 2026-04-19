// js/dashboard.js

document.addEventListener('DOMContentLoaded', () => {
    // Only run if the dashboard elements exist
    const dashTemp = document.getElementById('dash-temp');
    const dashAqi = document.getElementById('dash-aqi');

    if(dashTemp && dashAqi) {
        
        const loadDashboardData = (lat, lon) => {
            // Build URL with optional coords
            let url = 'php/api.php';
            if (lat && lon) {
                url += `?lat=${lat}&lon=${lon}`;
            }

            // Fetch data from our PHP backend which securely acts as a proxy to APIs
            fetch(url)
                .then(response => response.json())
                .then(data => {
                    if(data.status === 'success') {
                        // Update Temperature
                        dashTemp.innerText = `${data.weather.temperature}°C`;
                        
                        // Update AQI
                        dashAqi.innerText = data.air_quality.us_aqi;
                        
                        // Optional: color code AQI based on value
                        const aqiVal = parseInt(data.air_quality.us_aqi);
                        const aqiElement = dashAqi.parentElement;
                        if(aqiVal <= 50) {
                            aqiElement.style.borderLeft = '4px solid #66BB6A'; // Good
                        } else if(aqiVal <= 100) {
                            aqiElement.style.borderLeft = '4px solid #FFCA28'; // Moderate
                        } else {
                            aqiElement.style.borderLeft = '4px solid #EF5350'; // Unhealthy
                        }
                    } else {
                        dashTemp.innerText = "N/A";
                        dashAqi.innerText = "N/A";
                        console.error("Failed to load dashboard data");
                    }
                })
                .catch(error => {
                    console.error("API error:", error);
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
                    // Denied/Failed: Load with default Amaravati coords via backend
                    console.log("Geolocation denied. Using default location (Amaravati).");
                    loadDashboardData();
                }
            );
        } else {
            // Not supported: Load with default
            loadDashboardData();
        }
    }
});
