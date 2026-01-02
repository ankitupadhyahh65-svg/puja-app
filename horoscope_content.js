const horoscopeData = {
    // General templates to mix and match for variety
    predictions: [
        "Today feels like a fresh start. Energy is high, and you are ready to tackle challenges. Focus on your personal goals.",
        "A surprise encounter might bring a smile to your face today. Be open to new connections and conversations.",
        "You might feel a bit introspective today. It's a good time for meditation and reflecting on your long-term plans.",
        "Financial matters look positive. A small gain or good news regarding money is likely.",
        "Your creative juices are flowing. Spend some time on your hobbies or a project you've been putting off.",
        "Patience is key today. Situations might move slower than you'd like, but the outcome will be in your favor.",
        "Focus on your health and well-being. A walk in nature or a healthy meal will do wonders for your mood.",
        "Relationships are highlighted today. Spend quality time with loved ones or resolve a lingering misunderstanding.",
        "Career opportunities are on the horizon. Keep your eyes open for a chance to showcase your skills.",
        "Travel or planning a trip could be on your mind. Even a short break will rejuvenate your spirit.",
        "Trust your intuition. You have the answers you seek within yourself.",
        "A helping hand from a friend will make a difficult task much easier today. Don't hesitate to ask."
    ],
    colors: ["Red", "Blue", "Green", "Yellow", "Orange", "Purple", "White", "Gold", "Silver", "Pink"],
    numbers: [1, 3, 5, 7, 9, 11, 21, 8, 4, 12]
};

function getHoroscope(sign) {
    const date = new Date();
    const dateString = date.toDateString(); // "Sun Dec 28 2025" - ensures daily rotation

    // Simple hash function to generate a seeded random number from Date + Sign
    // This ensures the same prediction for the same sign on the same day.
    let seedStr = dateString + sign;
    let hash = 0;
    for (let i = 0; i < seedStr.length; i++) {
        let char = seedStr.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }

    // Helper to get consistent random index
    const getSeededIndex = (max, modifier = 0) => {
        return Math.abs((hash + modifier) % max);
    };

    const predictionIndex = getSeededIndex(horoscopeData.predictions.length, 0);
    const colorIndex = getSeededIndex(horoscopeData.colors.length, 10);
    const numberIndex = getSeededIndex(horoscopeData.numbers.length, 20);

    // Simulated Panchang Data (Consistent for the day)
    const tithis = ["Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami", "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima", "Amavasya"];
    const nakshatras = ["Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashirsha", "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha"];
    const pakshas = ["Shukla Paksha", "Krishna Paksha"];

    // Hash for Panchang (using only date, not sign, so it's same for everyone today)
    let dateHash = 0;
    for (let i = 0; i < dateString.length; i++) {
        dateHash = ((dateHash << 5) - dateHash) + dateString.charCodeAt(i);
        dateHash = dateHash & dateHash;
    }

    const tithi = tithis[Math.abs(dateHash % tithis.length)];
    const nakshatra = nakshatras[Math.abs((dateHash + 5) % nakshatras.length)];
    const paksha = pakshas[Math.abs((dateHash + 10) % pakshas.length)];
    const vikramSamvat = 2081; // Current approx Samvat

    return {
        title: sign + " Horoscope",
        date: dateString,
        prediction: horoscopeData.predictions[predictionIndex],
        luckyColor: horoscopeData.colors[colorIndex],
        luckyNumber: horoscopeData.numbers[numberIndex],
        panchang: {
            tithi: tithi,
            nakshatra: nakshatra,
            paksha: paksha,
            samvat: vikramSamvat,
            day: date.toLocaleDateString('en-US', { weekday: 'long' })
        },
        isHoroscope: true
    };
}
