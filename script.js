document.addEventListener('DOMContentLoaded', () => {
    const glassCard = document.getElementById('glassCard');
    const flame = document.getElementById('flame');
    const ramText = document.getElementById('ramText');

    // 3D Tilt Effect for the Glass Card
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;

        glassCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    // Reset card on mouse leave
    document.addEventListener('mouseleave', () => {
        glassCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
        glassCard.style.transition = 'all 0.5s ease';
    });

    document.addEventListener('mouseenter', () => {
        glassCard.style.transition = 'none';
    });


    // Interactive Flame - Follows mouse horizontally slightly when hovered over container
    const diyaContainer = document.getElementById('diyaContainer');

    diyaContainer.addEventListener('mousemove', (e) => {
        const rect = diyaContainer.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element.
        // center is rect.width / 2

        // Tilt flame slightly away from mouse cursor to simulate air disturbance
        const center = rect.width / 2;
        const tilt = (x - center) / 10; // max approx +/- 10 deg

        flame.style.transform = `rotate(${-tilt}deg) scale(1.1)`;
    });

    diyaContainer.addEventListener('mouseleave', () => {
        flame.style.transform = `rotate(0deg) scale(1)`;
    });

    // Simple interaction on Text Click
    ramText.addEventListener('click', () => {
        // Create a ripple or extra glow effect
        // For now, toggle a class
        ramText.style.color = '#fff';
        ramText.style.textShadow = '0 0 50px #fff, 0 0 100px #ff9933';

        setTimeout(() => {
            ramText.style.color = ''; // Reset
            ramText.style.textShadow = ''; // Reset
        }, 500);
    });

    // Initial setup for positions (adjust flame if needed based on image load)
    // In a real scenario, we might want to let user drag the flame, but this is good for now.

    const cardAarti = document.getElementById('cardAarti');
    if (cardAarti) {
        cardAarti.addEventListener('click', () => {
            window.location.href = 'aarti.html';
        });
    }

    const cardBhajan = document.getElementById('cardBhajan');
    if (cardBhajan) {
        cardBhajan.addEventListener('click', () => {
            window.location.href = 'bhajan.html';
        });
    }

    const cardHoroscope = document.getElementById('cardHoroscope');
    if (cardHoroscope) {
        cardHoroscope.addEventListener('click', () => {
            window.location.href = 'horoscope.html';
        });
    }

    const cardPanchang = document.getElementById('cardPanchang');
    if (cardPanchang) {
        cardPanchang.addEventListener('click', () => {
            window.location.href = 'panchang.html';
        });
    }

    const cardPanditji = document.getElementById('cardPanditji');
    if (cardPanditji) {
        cardPanditji.addEventListener('click', () => {
            window.location.href = 'panditji.html';
        });
    }

    const cardFestivals = document.getElementById('cardFestivals');
    if (cardFestivals) {
        cardFestivals.addEventListener('click', () => {
            window.location.href = 'festivals.html';
        });
    }

    const cardQRCode = document.getElementById('cardQRCode');
    if (cardQRCode) {
        cardQRCode.addEventListener('click', () => {
            window.location.href = 'qrcode.html';
        });
    }
});
