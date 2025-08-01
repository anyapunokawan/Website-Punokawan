document.addEventListener('DOMContentLoaded', function() {

    const nomorWhatsApp = '6285707377260';
    
    const pesanDefault = 'Saya ingin konsultasi, saya sudah menganggur 5 tahun.';

    const tombolWA = document.getElementById('tombol-wa');

    if (tombolWA) {
        const pesanEncoded = encodeURIComponent(pesanDefault);

        const linkWhatsApp = `https://wa.me/${nomorWhatsApp}?text=${pesanEncoded}`;

        tombolWA.href = linkWhatsApp;

        tombolWA.target = '_blank';
    }

});