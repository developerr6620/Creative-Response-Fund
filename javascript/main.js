document.addEventListener("DOMContentLoaded", function () {
    const innerLogoMenus = document.querySelector(".inner-logo-menus");
    const desktopMenu = document.querySelector(".tab-nav .menu");
    const menuListHTML = desktopMenu.innerHTML;
    const hamburgerBtn = document.createElement("button");
    hamburgerBtn.className = "hamburger-btn";
    hamburgerBtn.setAttribute("aria-label", "Open Menu");
    hamburgerBtn.innerHTML = `<img src="./image/menu.jpg" alt="Open Menu">`;
    innerLogoMenus.appendChild(hamburgerBtn);
    const overlay = document.createElement("div");
    overlay.className = "mobile-menu-overlay";
    overlay.innerHTML = `
        <div class="overlay-header">
        <p>Creative Respond Funds</p>
            <button class="close-btn" aria-label="Close Menu">
                <img src="./image/close.png" alt="Close Menu">
            </button>
        </div>
        <div class="overlay-menu-content">
            ${menuListHTML}
        </div>
    `;
    document.body.appendChild(overlay);
    const closeBtn = overlay.querySelector(".close-btn");
    hamburgerBtn.addEventListener("click", function () {
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
    });
    closeBtn.addEventListener("click", function () {
        overlay.classList.remove("active");
        document.body.style.overflow = "";
    });

    overlay.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            overlay.classList.remove("active");
            document.body.style.overflow = "";
        });
    });
    const tabletMobileQuery = window.matchMedia("(max-width: 1023px)");

    function handleResponsiveMenu(e) {
        if (e.matches) {
            desktopMenu.style.display = "none";
            hamburgerBtn.style.display = "block";
        } else {
            desktopMenu.style.display = "block";
            hamburgerBtn.style.display = "none";
            overlay.classList.remove("active");
            document.body.style.overflow = "";
        }
    }
    handleResponsiveMenu(tabletMobileQuery);
    tabletMobileQuery.addEventListener("change", handleResponsiveMenu);
});
