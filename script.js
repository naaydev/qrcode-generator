function generateQR() {
    const text = document.getElementById('text').value;
    if (!text) {
        alert('Digite um texto ou URL!');
        return;
    }
    const qrImage = document.getElementById('qrImage');
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(text)}`;
    document.getElementById('qrDisplay').style.display = 'block';
}

document.getElementById('text').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') generateQR();
});