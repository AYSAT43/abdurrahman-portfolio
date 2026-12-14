
// 1. Welcome message
console.log("Welcome to Abdurrahman's Portfolio!");

// 2. Mobile navigation menu
const menu = document.querySelector(".nav-links");
const menuButton = document.querySelector(".menu-button");

if (menu && menuButton) {

    // Open and close the menu
    menuButton.addEventListener("click", function () {

        menu.classList.toggle("active");

        const isOpen = menu.classList.contains("active");

        menuButton.textContent = isOpen ? "✕" : "☰";

        menuButton.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    // Close menu after clicking a link
    document.querySelectorAll(".nav-links a").forEach(function(link) {

        link.addEventListener("click", function() {

            menu.classList.remove("active");

            menuButton.textContent = "☰";

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.setAttribute("aria-label", "Open navigation");
        });

    });
}

// 3. Project button interaction
const projectButton = document.querySelector(
    '.hero-buttons a[href="#projects"]'
);

if (projectButton) {
    projectButton.addEventListener("click", function() {
        console.log("Visitor wants to see my projects!");
    });
}

// 4. Automatically update footer year
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        "© " + new Date().getFullYear() +
        " Abdurrahman Yusuf. All rights reserved.";
}
