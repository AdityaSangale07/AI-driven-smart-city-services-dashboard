function simulateMapMovement() {
    const map = document.querySelector('.map-placeholder');
    if (!map) return;

    const dot = document.createElement('div');
    dot.className = 'pulse-dot';
    dot.style.position = 'absolute';
    dot.style.top = Math.floor(Math.random() * 80 + 10) + '%';
    dot.style.left = Math.floor(Math.random() * 80 + 10) + '%';
    
    map.appendChild(dot);

    setTimeout(() => {
        dot.remove();
    }, 3000);
}
setInterval(simulateMapMovement, 2000);