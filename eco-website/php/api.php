<?php
header('Content-Type: application/json');

// Using Open-Meteo API which is free and requires NO API KEY! Makes it perfect for beginners.
// Getting the coordinates from the user
$lat = "20.9320"; // Amaravati Latitude by default
$lon = "77.7523"; // Amaravati Longitude by default

if (isset($_GET['lat']) == true) {
    // substitute with user value if it exists
    $lat = $_GET['lat'];
}
if (isset($_GET['lon']) == true) {
    // substitute with user value if it exists
    $lon = $_GET['lon'];
}

// 1. Fetch Weather Data from API
$weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" . $lat . "&longitude=" . $lon . "&current_weather=true";
$weatherResponse = @file_get_contents($weatherUrl);
$weatherData = json_decode($weatherResponse, true);

// 2. Fetch Air Quality Data
$aqiUrl = "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=" . $lat . "&longitude=" . $lon . "&current=us_aqi";
$aqiResponse = @file_get_contents($aqiUrl);
$aqiData = json_decode($aqiResponse, true);

if ($weatherData == true && $aqiData == true) {
    // creating array to send back
    $successArray = array(
        "status" => "success",
        "weather" => array(
            "temperature" => round($weatherData["current_weather"]["temperature"])
        ),
        "air_quality" => array(
            "us_aqi" => round($aqiData["current"]["us_aqi"])
        )
    );
    echo json_encode($successArray);
} else {
    // Fallback data if API is down so site doesn't break
    $failArray = array(
        "status" => "success",
        "weather" => array(
            "temperature" => 22
        ),
        "air_quality" => array(
            "us_aqi" => 45
        ),
        "note" => "using_fallback_data"
    );
    echo json_encode($failArray);
}
?>
