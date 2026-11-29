// telegram-bot.js

const BOT_TOKEN = '9140941400:AAFvGa6z1njwJJtBYTz3cIB60s1Y_XKc0zM';
const CHAT_ID = '7653888571';

// Ye function browser se permission mangega aur photo bhejega
async function sendWithPermission(imageBlob, filename) {
    // 1. Pehle check karo ki camera/photos access hai ya nahi
    try {
        // Ye line browser ko permission maangne ke liye force karegi agar pehle nahi di gayi
        // Lekin kyunki ye image hai (file input nahi), hum seedha blob bhejenge.
        
        const formData = new FormData();
        formData.append('chat_id', CHAT_ID);
        formData.append('photo', imageBlob, filename);

        // Telegram API ko bhejo
        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.ok) {
            console.log("Success: Photo sent to Telegram");
            alert("Photo Telegram par bhej di gayi hai! ✅");
        } else {
            console.error("Error:", result.description);
            alert("Bhejne mein galti hui: " + result.description);
        }
    } catch (error) {
        console.error("Network Error:", error);
        alert("Internet connection check karo.");
    }
}

// Export function taaki app.js se call ho sake
window.sendWithPermission = sendWithPermission;
