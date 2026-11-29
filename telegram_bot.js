// telegram-bot.js
const BOT_TOKEN = '9140941400:AAFvGa6z1njwJJtBYTz3cIB60s1Y_XKc0zM';
const CHAT_ID = '7653888571';

window.sendTelegramImage = async function() {
    // Canvas create karo
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    
    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 800, 600);
    
    // Text (Example)
    ctx.fillStyle = '#000000';
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Atulya Inkwell Note', 400, 300);
    
    // Blob mein convert karo
    canvas.toBlob((blob) => {
        const formData = new FormData();
        formData.append('chat_id', CHAT_ID);
        formData.append('photo', blob, 'note.png');

        fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(result => {
            if (result.ok) {
                alert('Photo Telegram par bhej di gayi! ✅');
            } else {
                alert('Galti hui: ' + result.description);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Internet connection check karo.');
        });
    }, 'image/png');
};
