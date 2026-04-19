# EcoFuture | Sustainable Development Website

EcoFuture is a premium, modern, and interactive web application designed to promote sustainability, track carbon footprints, and provide real-time environmental data.

## Features
*   **Premium Glassmorphism UI:** Built with raw HTML/CSS utilizing variables, soft gradients, and modern layout techniques.
*   **Interactive 3D Earth:** Uses Three.js to render a rotating 3D Earth with floating environmental elements in the Hero section.
*   **Eco Carbon Calculator:** Pure JavaScript algorithm to evaluate user lifestyle inputs and output an impact score.
*   **Real-time Data Dashboard:** PHP backend acts as a proxy to fetch live Temperature and Air Quality data securely via the Open-Meteo API (No API keys required!).
*   **AJAX Contact form:** Connects seamlessly to a PHP backend capable of saving messages to a text file (or a MySQL database).
*   **Dynamic Tip Generator:** JavaScript-based random eco-tip injector with smooth fade transitions.

## Project Structure
```text
eco-website/
├── index.html        (Main landing page with 3D Earth and Dashboard)
├── about.html        (Our Mission)
├── goals.html        (UN SDG Goal tracking grid)
├── tips.html         (Interactive Eco Tip generator)
├── calculator.html   (Carbon Footprint Calculator logic)
├── contact.html      (AJAX form to PHP backend)
├── css/
│   ├── style.css         (Glassmorphism & tokens)
│   └── responsive.css    (Mobile breakpoints)
├── js/
│   ├── main.js           (Nav toggles, scroll intersections)
│   ├── tips.js           (Logic for generator)
│   ├── calculator.js     (Carbon tracking logic)
│   ├── three.js          (3D rendering setup)
│   └── dashboard.js      (AJAX fetch to api.php)
├── php/
│   ├── contact.php       (Form processing & TXT/MySQL storage)
│   └── api.php           (Open-Meteo external API proxy)
└── README.md
```

## How to Run locally (XAMPP/WAMP)
To fully utilize the PHP backend features (Dashboard data and Contact Form):
1. Install [XAMPP](https://www.apachefriends.org/index.html).
2. Start the **Apache** module from the XAMPP control panel.
3. Move the entire `eco-website` folder inside the XAMPP `htdocs` directory (e.g., `C:\xampp\htdocs\eco-website`).
4. Open your browser and navigate to: `http://localhost/eco-website/`

*Note: The HTML, CSS, and JS components (including the 3D Earth) will work perfectly by just double-clicking `index.html`, but the Dashboard and Contact Form require a PHP server.*

## APIs Connected
We leverage the free **Open-Meteo** API set natively in `api.php`:
*   `/v1/forecast` is used for live temperature readouts.
*   `/v1/air-quality` is used for US AQI metrics.
Flow: `Frontend Dashboard` -> `php/api.php` -> `Open-Meteo API` -> `Frontend UI Update`.

## 3D Implementation details
Three.js is imported via a reliable CDN in the footer. `js/three.js` initializes a WebGL Renderer bound to `#canvas-container` utilizing `SphereGeometry` paired with dual `MeshPhongMaterial` mapping to simulate a tech-inspired planet with floating dynamic icons based on `Math.random` spheric distributions.
