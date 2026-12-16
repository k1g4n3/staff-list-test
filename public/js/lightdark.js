
document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("themeToggle");

    // Load saved theme
    let darkMode = localStorage.getItem("theme") !== "light";

    function applyTheme() {

        document.body.classList.toggle("dark-mode", darkMode);
        document.body.classList.toggle("light-mode", !darkMode);

        // Update button if it exists on this page
        if (themeToggle) {
            themeToggle.textContent = darkMode
                ? "☀️ Light Mode"
                : "🌙 Dark Mode";

            themeToggle.classList.toggle("btn-outline-light", darkMode);
            themeToggle.classList.toggle("btn-outline-dark", !darkMode);
        }

        // Update navbar
        const navbar = document.getElementById("topNavbar");

        if (navbar) {
            navbar.classList.toggle("navbar-dark", darkMode);
            navbar.classList.toggle("navbar-light", !darkMode);

            navbar.classList.toggle("bg-dark", darkMode);
            navbar.classList.toggle("bg-light", !darkMode);
        }

        // Update sidebar
        const sidebar = document.getElementById("sidebar-wrapper");

        if (sidebar) {
            sidebar.classList.toggle("bg-dark", darkMode);
            sidebar.classList.toggle("bg-light", !darkMode);

            const heading = sidebar.querySelector(".sidebar-heading");

            if (heading) {
                heading.classList.toggle("text-white", darkMode);
                heading.classList.toggle("text-dark", !darkMode);
            }

            sidebar.querySelectorAll(".list-group-item").forEach(link => {
                link.classList.toggle("bg-dark", darkMode);
                link.classList.toggle("bg-light", !darkMode);
                link.classList.toggle("text-white", darkMode);
                link.classList.toggle("text-dark", !darkMode);
            });
        }

    }

    // Apply theme when page loads
    applyTheme();

    // Switch theme
    if (themeToggle) {
        themeToggle.addEventListener("click", function () {

            darkMode = !darkMode;

            localStorage.setItem(
                "theme",
                darkMode ? "dark" : "light"
            );

            applyTheme();

        });
    }

});
