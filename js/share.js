document.addEventListener('DOMContentLoaded', function () {
    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn && navigator.share) {
        shareBtn.addEventListener('click', function (e) {
            e.preventDefault();
            navigator.share({
                title: 'Blood Bridge',
                text: 'Check out Blood Bridge – a platform for blood donation and requests!',
                url: window.location.href
            });
        });
    } else if (shareBtn) {
        shareBtn.addEventListener('click', function (e) {
            e.preventDefault();
            alert('Sharing is not supported on this browser.');
        });
    }
});