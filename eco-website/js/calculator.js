// js/calculator.js

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('eco-form');
    const scoreCircle = document.getElementById('score-circle');
    const scoreText = document.getElementById('score-text');
    const scoreDesc = document.getElementById('score-desc');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get Values
            const travelScore = parseInt(document.getElementById('travel-mode').value);
            const electricity = parseInt(document.getElementById('electricity').value);
            const dietScore = parseInt(document.getElementById('diet').value);

            // Basic beginner-friendly algorithm
            let elecScore = 0;
            if(electricity > 800) elecScore = 10;
            else if(electricity > 400) elecScore = 5;
            else elecScore = 2;

            // Total Score (Lower is better, scale 1-100 concept where 100 is terrible)
            // Normalizing base values into a 0-100 impact scale mock
            const baseline = 20; 
            const totalImpact = baseline + (travelScore * 3) + (elecScore * 2) + (dietScore * 3);
            
            // Format to maximum 100
            const finalScore = Math.min(totalImpact, 100);

            // Animate number
            animateValue(scoreCircle, 0, finalScore, 1000);

            // Update UI based on result
            setTimeout(() => {
                if(finalScore < 40) {
                    scoreCircle.style.color = '#2E7D32'; // Green
                    scoreCircle.style.borderColor = 'rgba(46, 125, 50, 0.2)';
                    scoreText.innerText = "Excellent!";
                    scoreDesc.innerText = "Your carbon footprint is well below average. You are a planetary champion!";
                } else if(finalScore < 70) {
                    scoreCircle.style.color = '#F57C00'; // Orange
                    scoreCircle.style.borderColor = 'rgba(245, 124, 0, 0.2)';
                    scoreText.innerText = "Average";
                    scoreDesc.innerText = "You have an average footprint. There's room for improvement in your daily habits.";
                } else {
                    scoreCircle.style.color = '#D32F2F'; // Red
                    scoreCircle.style.borderColor = 'rgba(211, 47, 47, 0.2)';
                    scoreText.innerText = "High Impact";
                    scoreDesc.innerText = "Your footprint is quite large. We highly recommend reviewing our Eco Tips to make a change.";
                }
            }, 1000);
        });
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
