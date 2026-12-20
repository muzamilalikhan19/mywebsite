/* =================================
   MAIN JAVASCRIPT
================================= */

// Automatically update footer year

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// Close mobile navigation after clicking a link

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarMenu.classList.contains("show")) {

            const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            menu.hide();

        }

    });

});