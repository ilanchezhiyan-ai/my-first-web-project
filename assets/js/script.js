// 1. Live Clock Function
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    const dateString = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    document.getElementById('clock').textContent = timeString;
    document.getElementById('date-display').textContent = dateString;
}

// Update clock every second
setInterval(updateClock, 1000);
updateClock(); // Run immediately on load

// 2. Theme Switcher
const themeSelect = document.getElementById('theme-select');
themeSelect.addEventListener('change', (e) => {
    const selection = e.target.value;
    
    if (selection === 'dark') {
        document.body.style.backgroundColor = '#1a1a1a';
        document.querySelector('.card').style.background = '#333';
        document.querySelector('.card').style.color = 'white';
    } else if (selection === 'sunset') {
        document.body.style.backgroundColor = '#ff7e5f';
        document.querySelector('.card').style.background = '#fff';
        document.querySelector('.card').style.color = '#333';
    } else {
        document.body.style.backgroundColor = '#f4f7f6';
        document.querySelector('.card').style.background = '#fff';
    }
});