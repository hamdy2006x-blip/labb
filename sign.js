// Update sidebar icon colors based on background
function updateSidebarIcons() {
    const body = document.body;
    const icons = document.querySelectorAll('.sidebar a i');
    const isLight = body.classList.contains('light-bg');
    icons.forEach(icon => {
        icon.style.color = isLight ? '#000' : '#fff';
    });
}

// Initialize icon colors
updateSidebarIcons();

// Example toggle for testing
function toggleTheme() {
    const body = document.body;
    body.classList.toggle('light-bg');
    body.classList.toggle('dark-bg');
    updateSidebarIcons();
}