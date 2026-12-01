document.addEventListener('DOMContentLoaded', function () {
    var current = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(function (link) {
        if (link.getAttribute('href') === current) {
            link.classList.add('active');
        }
    });
});
