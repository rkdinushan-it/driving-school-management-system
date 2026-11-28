document.addEventListener("DOMContentLoaded", function () {
    console.log("DriveXpert Academy Dashboard initialized...");

    // 1. Navigation Active Link Highlight
    const currentPath = window.location.pathname.replace(/\/$/, ""); // remove trailing /
    const navLinks = document.querySelectorAll('.nav-link, .mod-pill');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href').replace(/\/$/, "");

        if (linkPath === currentPath) {
            link.classList.add("active"); // better than inline style
        }
    });

    // 2. Car Animation Hover Effect
    const car = document.querySelector('.car-wrap');

    if (car) {
        car.addEventListener('mouseenter', () => {
            car.style.transform = "scale(1.1)";
            car.style.transition = "transform 0.4s ease";
        });

        car.addEventListener('mouseleave', () => {
            car.style.transform = "scale(1)";
        });
    }

    // 3. Button Click Logging (Debugging)
    const buttons = document.querySelectorAll('.btn-main, .btn-ghost, .mod-pill');

    buttons.forEach(btn => {
        btn.addEventListener('click', function () {
            console.log("Navigating to module:", this.innerText.trim());
        });
    });
});