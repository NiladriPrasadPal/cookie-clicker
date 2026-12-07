const game = {
    cookies: 0,
    cookiesPerSecond: 0
};

const cookieCount = document.getElementById("cookie-count");
const cpsCount = document.getElementById("cps-count");
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelector(".panel-content");
const panelTitle = document.getElementById("panel-title");

const tabTitles = {
    shop: 'Cookie Shop',
    upgrades: "Upgrades",
    achivements: "Achievements",
    stats: "Statistics",
    settings: "Settings"
};

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const selectedTab = tab.dataset.tab;

        tabs.forEach(button => {
            button.classList.remove("active");
        });

        panels.forEach(panel => {
            panel.classList.add("hidden");
        });

        tab.classList.add("active");

        document.getElementById(selectedTab)
            .classList.remove("hidden");

        panelTitle.textContent = tabTitles[selectedTab];
    });
});

function updateDisplay() {
    cookieCount.textContent = Math.floor(game.cookies);
    cpsCount.textContent = game.cookiesPerSecond;
}