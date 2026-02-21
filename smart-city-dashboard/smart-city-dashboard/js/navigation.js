document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
});

function toggleAI() {
    const chatBox = document.getElementById('ai-assistant-overlay');
    if (chatBox) {
        chatBox.classList.toggle('d-none');
    } else {
        window.location.href = 'ai-assistant.html';
    }
}