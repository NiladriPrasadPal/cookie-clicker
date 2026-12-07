const game = {
    cookies: 0,
    cookiesPerSecond: 0,
    totalClicks: 0,
    clickPower: 1
};

const cookieCount = document.getElementById("cookie-count");
const cpsCount = document.getElementById("cps-count");
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelector(".panel-content");
const panelTitle = document.getElementById("panel-title");
const cookieButton = document.getElementById("cookie-button");
const floatingLayer = document.getElementById("floating-layer");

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

cookieButton.addEventListener("click", (event) => {
    game.cookies += game.clickPower;
    game.totalClicks++;
    updateDisplay();
    cookieButton.classList.remove("pop");
    void cookieButton.offsetWidth;
    cookieButton.classList.add("pop");
    createFloatingNumber(event);
});

function createFloatingNumber(event) {
    const number = document.createElement("div");
    number.classList.add("float-number");
    number.textContent = `+${game.clickPower}`;
    const worldRect = floatingLayer.getBoundingClientRect();
    number.style.left = `${event.clientX - worldRect.left}px`;
    number.style.top = `${event.clientY - worldRect.top}px`;

    floatingLayer.appendChild(number);

    setTimeout(() => {
        number.remove();
    }, 850);
}