// Handle Dark and Light mode
const toggleButton = document.getElementById('toggle-mode');
const modeIcon = document.getElementById('mode-icon');

// Load saved mode from localStorage
const currentMode = localStorage.getItem('mode');
if (currentMode === 'dark') {
    document.body.classList.add('dark-mode');
    modeIcon.classList.replace('fa-sun', 'fa-moon');
}

toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('mode', 'dark');
        modeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
        localStorage.setItem('mode', 'light');
        modeIcon.classList.replace('fa-moon', 'fa-sun');
    }
})

//Handle Login Form Submission
const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = usernameInput.ariaValueMax.trim();
    const password = passwordInput.ariaValueMax.trim();
    if (!username || !password) {
        alert('please fill in both fields.');
        return;
    }
    alert('Welcome, ${username}!');
});