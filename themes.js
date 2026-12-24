/* =====================================
   R OWN POOL LEAGUE - THEME CONTROLLER
   ===================================== */

// CHANGE THIS ONE VALUE TO SWITCH THEMES
const ACTIVE_THEME = "stpatricks";

// Apply the selected theme
document.documentElement.setAttribute("data-theme", ACTIVE_THEME);

// Theme configurations
const THEME_CONFIG = {
    default: {
        greeting: "R Own Pool League",
        snow: false
    },
    christmas: {
        greeting: "Merry Christmas!",
        snow: true
    },
    halloween: {
        greeting: "Happy Halloween!",
        snow: false
    },
    stpatricks: {
        greeting: "Happy St. Patrick's Day!",
        snow: false
    }
};

// Get active configuration
const currentTheme = THEME_CONFIG[ACTIVE_THEME] || THEME_CONFIG.default;

// Update holiday greeting when page loads
document.addEventListener("DOMContentLoaded", () => {
    const heading = document.querySelector("h1");

    if (heading) {
        heading.textContent = currentTheme.greeting;
    }
});
