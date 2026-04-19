// js/tips.js

document.addEventListener('DOMContentLoaded', () => {
    const tips = [
        "Unplug electronics when not in use. Phantom energy drain accounts for up to 10% of residential energy use.",
        "Switch to a cold water cycle for laundry. It saves energy and helps clothes last longer.",
        "Replace your showerhead with a low-flow model to save thousands of gallons of water annually.",
        "Implement a 'meatless Monday'. Reducing meat consumption drastically cuts your carbon and water footprint.",
        "Opt for reusable containers and beeswax wraps instead of single-use plastic wrap.",
        "Defrost your fridge regularly. Ice buildup makes the motor work harder, consuming much more energy.",
        "Buy local seasonal produce. It reduces transportation emissions and supports local agricultural ecosystems.",
        "Compost kitchen scraps. It reduces landfill methane emissions and creates rich fertilizer for plants.",
        "Use natural light wherever possible during the day to minimize artificial lighting usage.",
        "Switch to LED bulbs. They use 75% less energy and last 25 times longer than incandescent lighting."
    ];

    const generateBtn = document.getElementById('generate-tip-btn');
    const tipDisplay = document.getElementById('tip-display');

    if(generateBtn && tipDisplay) {
        generateBtn.addEventListener('click', () => {
            // Remove animation class to reset it
            tipDisplay.classList.remove('fade-transition');
            
            // Force reflow
            void tipDisplay.offsetWidth;
            
            // Pick a random tip
            const randomIndex = Math.floor(Math.random() * tips.length);
            tipDisplay.innerHTML = tips[randomIndex];
            
            // Add animation class
            tipDisplay.classList.add('fade-transition');
        });
    }
});
