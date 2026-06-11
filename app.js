const songLyrics = [
    { text: "Say you want the moon", delay: 1000 },
    { text: "Watch me learn to fly", delay: 1500 },
    { text: "Ain't no mountain you could point to", delay: 1800 },
    { text: "I wouldn't climb", delay: 1200 },
    { text: "It's crazy, but it's true", delay: 1500 },
    { text: "There's nothing I won't do", delay: 1500 },
    { text: "I'd risk it all for you", delay: 1800 }
];

// Fungsi buat animasi ngetik per huruf
const typeEffect = async (text) => {
    let currentLine = "";
    for (const char of text) {
        currentLine += char;
        // Kita timpa baris yang sama di console (biar kayak ngetik)
        console.log("%c--- 🎤 Risk It All - Typing Mode ---", "color: gray;");
        console.log(`%c${currentLine}`, "color: #00ff00; font-size: 20px; font-weight: bold;");
        
        // Kecepatan ngetik per huruf (50ms)
        await new Promise(res => setTimeout(res, 50));
    }
};

const playKaraoke = async (list) => {
    for (const item of list) {
        // Nunggu jeda antar baris
        await new Promise(res => setTimeout(res, item.delay));
        // Jalanin animasi ngetik buat baris ini
        await typeEffect(item.text);
    }
    console.log("%c\n--- Selesai! ---", "color: yellow;");
};

playKaraoke(songLyrics);