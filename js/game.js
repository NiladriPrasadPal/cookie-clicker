const game = {
    cookies: 0,
    cookiesPerSecond: 0,
    totalClicks: 0,
    clickPower: 1,
    buildings: {},
    purchasedUpgrades: [],
    totalCookiesEarned: 0,
    totalBuildingPurchased: 0,
    unlockedAchievements: []
};

const cookieCount = document.getElementById("cookie-count");
const cpsCount = document.getElementById("cps-count");
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel-content");
const panelTitle = document.getElementById("panel-title");
const cookieButton = document.getElementById("cookie-button");
const floatingLayer = document.getElementById("floating-layer");
const shopItems = document.getElementById("shop-items");
const upgradeItems = document.getElementById("upgrade-items");
const achievementItems = document.getElementById("achievement-items");
const statsContent = document.getElementById("stats-content");
const saveButton = document.getElementById("save-button");
const resetButton = document.getElementById("reset-button");
const saveStatus = document.getElementById("save-status");

const SAVE_KEY = "cookieCornerSave";

const tabTitles = {
    shop: 'Cookie Shop',
    upgrades: "Upgrades",
    achievements: "Achievements",
    stats: "Statistics",
    settings: "Settings"
};

const buildings = [
    {
        id: "cursor",
        name: "Cursor",
        description: "A little helper for your bakery.",
        price: 15,
        cps: 0.1,
        icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path fill="#4b2b20" d="M9 5v31l9-9 7 14 7-3-7-14h13z"/>
            <path fill="#fff3dc" d="M13 12v17l5-5 7 12 3-1-7-13h10z"/>
        </svg>`
    },
    {
        id: "grandma",
        name: "Grandma",
        description: "Baking cookies with love.",
        price: 100,
        cps: 1,
        icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="14" r="10" fill="#e6b78d"/>
            <path fill="#fff3dc" d="M12 13c0-12 24-15 24 0-5-5-18-5-24 0z"/>
            <path fill="#9c6550" d="M10 45c0-13 5-20 14-20s14 7 14 20z"/>
            <circle cx="20" cy="15" r="1.5" fill="#4b2b20"/>
            <circle cx="28" cy="15" r="1.5" fill="#4b2b20"/>
            <path d="M20 20q4 4 8 0" fill="none" stroke="#4b2b20" stroke-width="2"/>
        </svg>`
    },
    {
        id: "bakery",
        name: "Bakery",
        description: "Fresh cookies from the oven.",
        price: 2500,
        cps: 20,
        icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path fill="#c77f50" d="M5 20 24 5l19 15v25H5z"/>
            <path fill="#fff3dc" d="M9 21 24 9l15 12v20H9z"/>
            <path fill="#d58b43" d="M17 29h14v12H17z"/>
            <path fill="#4b2b20" d="M20 32h8v9h-8z"/>
            <path fill="#9eafb0" d="M11 23h26v5H11z"/>
        </svg>`
    },
    {
        id: "farm",
        name: "Cookie Farm",
        description: "Growing ingredients for cookies.",
        price: 2500,
        cps: 20,
        icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path fill="#8a623e" d="M5 36h38v8H5z"/>
            <path fill="#6d8a5a" d="M10 36V15h5v21zm12 0V9h5v27zm12 0V17h5v19z"/>
            <path fill="#e9c77e" d="M12 15q-9-5-7-10 8 0 7 10zm0 0q9-5 7-10-8 0-7 10zm12-6q-9-5-7-10 8 0 7 10zm0 0q9-5 7-10-8 0-7 10zm12 8q-9-5-7-10 8 0 7 10zm0 0q9-5 7-10-8 0-7 10z"/>
        </svg>`
    },
    {
        id: "mine",
        name: "Cookie Mine",
        description: "Digging up delicious resources.",
        price: 12000,
        cps: 90,
        icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path fill="#8a623e" d="M4 42 12 12h24l8 30z"/>
            <path fill="#4b2b20" d="M14 42V27q10-17 20 0v15z"/>
            <path fill="#d58b43" d="m24 5 5 8-5 8-5-8z"/>
            <path fill="#fff3dc" d="M22 29h4v13h-4z"/>
        </svg>`
    },
    {
        id: "factory",
        name: "Factory",
        description: "Mass-producing cookies.",
        price: 65000,
        cps: 400,
        icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path fill="#9eafb0" d="M5 20 17 12v8l12-8v8l14-8v28H5z"/>
            <path fill="#4b2b20" d="M11 28h7v9h-7zm12 0h7v9h-7zm12 0h5v9h-5z"/>
            <path fill="#c77f70" d="M8 5h6v12H8zm25-3h6v12h-6z"/>
        </svg>`
    },
    {
        id: "lab",
        name: "Cookie Lab",
        description: "Experimenting with new recipes.",
        price: 350000,
        cps: 1800,
        icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path fill="#9eafb0" d="M17 5h14v5l-3 5v20l8 8H12l8-8V15l-3-5z"/>
            <path fill="#d58b43" d="M19 27h10v7H19z"/>
            <path fill="#6d8a5a" d="M20 30h8v3h-8z"/>
            <circle cx="24" cy="22" r="2" fill="#fff3dc"/>
        </svg>`
    },
    {
        id: "planet",
        name: "Cookie Planet",
        description: "A whole planet of cookies.",
        price: 2000000,
        cps: 9000,
        icon: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="17" fill="#d58b43"/>
            <path d="M9 18q15-12 30 0M8 28q16 12 32 0" fill="none" stroke="#6d8a5a" stroke-width="5"/>
            <circle cx="18" cy="16" r="2" fill="#4b2b20"/>
            <circle cx="30" cy="25" r="2" fill="#4b2b20"/>
            <circle cx="20" cy="32" r="2" fill="#4b2b20"/>
            <ellipse cx="24" cy="24" rx="23" ry="9" fill="none" stroke="#fff3dc" stroke-width="2"/>
        </svg>`
    }
];

const upgrades = [
    {
        id: "reinforced-finger",
        name: "Reinforced Finger",
        description: "Double your cookie clicking power.",
        price: 100,
        multiplier: 2
    },
    {
        id: "double-click",
        name: "Double Click",
        description: "Make every click twice as powerful.",
        price: 500,
        multiplier: 2
    },
    {
        id: "super-click",
        name: "Super Click",
        description: "Your clicking power increases again.",
        price: 2500,
        multiplier: 3
    },
    {
        id: "cookie-magic",
        name: "Cookie Magic",
        description: "Harness the power of magical cookies.",
        price: 10000,
        multiplier: 5
    }
];

const achievements = [
    {
        id: "first-click",
        name: "First Click",
        description: "Click your first cookie.",
        requirement: 1,
        type: "clicks"
    },
    {
        id: "click-happy",
        name: "Click Happy",
        description: "Click the cookie 100 times.",
        requirement: 100,
        type: "clicks"
    },
    {
        id: "cookie-collector",
        name: "Cookie Collector",
        description: "Earn 1,000 cookies.",
        requirement: 1000,
        type: "cookies"
    },
    {
        id: "cookie-tycoon",
        name: "Cookie Tycoon",
        description: "Earn 10,000 cookies.",
        requirement: 10000,
        type: "cookies"
    },
    {
        id: "first-helper",
        name: "First Helper",
        description: "Purchase your first building.",
        requirement: 1,
        type: "buildings",
    },
    {
        id: "big-business",
        name: "Big Business",
        description: "Purchase 25 buildings.",
        requirement: 25,
        type: "buildings"
    }
];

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
    cpsCount.textContent = Number(game.cookiesPerSecond.toFixed(1));
    updateShopButtons();
    updateUpgradeButtons();
    renderStats();
}

cookieButton.addEventListener("click", (event) => {
    game.cookies += game.clickPower;
    game.totalClicks++;
    game.totalCookiesEarned += game.clickPower;
    checkAchievements();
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

function renderShop() {
    shopItems.innerHTML = buildings.map(building => {
        const owned = game.buildings[building.id] || 0;
        const price = Math.ceil(building.price * Math.pow(1.15, owned));

        return `
            <article class="item-card">
                <div class="item-icon" data-icon="${building.id}">
                    ${building.icon}
                </div>
                <div class="item-info">
                    <p class="item-name">${building.name}</p>
                    <p class="item-description">${building.description}</p>
                    <p class="item-price">
                        ${price.toLocaleString()} cookies
                    </p>
                </div>

                <div class="item-count">${owned}</div>
                <button
                    class="buy-button"
                    data-building-id="${building.id}"
                    ${game.cookies < price? "disabled" : ""}
                >
                    Buy
                </button>
            </article>
        `;
    }).join("");
}

function renderUpgrades() {
    const availableUpgrades = upgrades.filter(upgrade => {
        return !game.purchasedUpgrades.includes(upgrade.id);
    });

    if (availableUpgrades.length === 0) {
        upgradeItems.innerHTML = `
            <p class="empty-message">
                You've purchased every upgrade!
            </p>
        `;
        return;
    }

    upgradeItems.innerHTML = availableUpgrades.map(upgrade => {
        return `
            <article class="item-card upgrade-card">
                <div class="item-info">
                    <p class="item-name">${upgrade.name}</p>
                    <p class="item-description">${upgrade.description}</p>
                    <p class="item-price">
                        ${upgrade.price.toLocaleString()} cookies
                    </p>
                </div>

                <button
                    class="buy-button"
                    data-upgrade-id="${upgrade.id}"
                    ${game.cookies < upgrade.price ? "disabled" : ""}
                >
                    Buy
                </button>
            </article>
        `;
    }).join("");
}

function renderAchievements() {
    achievementItems.innerHTML = achievements.map(achievement => {
        const unlocked = game.unlockedAchievements.includes(achievement.id);

        return `
            <article class="item-card achievement-card ${unlocked ? "unlocked" : "locked"}">
                <div class="item-info">
                    <p class="item-name">${achievement.name}</p>
                    <p class="item-description">${achievement.description}</p>
                </div>

                <span class="achievement-status">
                    ${unlocked ? "UNLOCKED" : "LOCKED"}
                </span>
            </article>
        `;
    }).join("");
}

function renderStats() {
    const totalBuildings = Object.values(game.buildings).reduce(
        (total, building) => total + building.owned,
        0
    );

    const stats = [
        {
            name: "Cookies in Bank",
            value: Math.floor(game.cookies).toLocaleString()
        },
        {
            name: "Total Cookies Earned",
            value: Math.floor(game.totalCookiesEarned).toLocaleString()
        },
        {
            name: "Cookies Per Second",
            value: game.cookiesPerSecond.toFixed(1)
        },
        {
            name: "Total Clicks",
            value: game.totalClicks.toLocaleString()
        },
        {
            name: "Buildings Purchased",
            value: totalBuildings.toLocaleString()
        },
        {
            name: "Upgrades Purchased",
            value: game.purchasedUpgrades.length
        },
        {
            name: "Achievements Unlocked",
            value: game.unlockedAchievements.length
        }
    ];

    statsContent.innerHTML = stats.map(stat => `
        <article class="item-card stat-card">
            <p class="item-description">${stat.name}</p>
            <p class="item-name">${stat.value}</p>
        </article>
    `).join("");
}

function checkAchievements() {
    achievements.forEach(achievement => {
        if (game.unlockedAchievements.includes(achievement.id)) {
            return;
        }
        let progress = 0;
        if (achievement.type === "clicks") {
            progress = game.totalClicks;
        }
        if (achievement.type === "cookies") {
            progress = game.totalCookiesEarned;
        }
        if (achievement.type === "buildings") {
            progress = game.totalBuildingsPurchased;
        }
        if (progress >= achievement.requirement) {
            game.unlockedAchievements.push(achievement.id);
            renderAchievements();
        }
    });
}

function updateShopButtons() {
    document.querySelectorAll(".buy-button").forEach(button => {
        const buildingId = button.dataset.buildingId;
        const building = buildings.find(item => item.id === buildingId);
        if (!building) return;
        const owned = game.buildings[buildingId] || 0;
        const price = Math.ceil(building.price * Math.pow(1.15, owned));
        button.disabled = game.cookies < price;
    });
}

shopItems.addEventListener("click", (event) => {
    const button = event.target.closest(".buy-button");
    if (!button) return;
    const buildingId = button.dataset.buildingId;
    buyBuilding(buildingId);
});

function buyBuilding(buildingId) {
    const building = buildings.find(item => item.id === buildingId);

    if (!building) return;

    const owned = game.buildings[buildingId] || 0;
    const price = Math.ceil(building.price * Math.pow(1.15, owned));

    if (game.cookies < price) return;
    game.cookies -= price;
    game.buildings[buildingId] = owned + 1;
    game.totalBuildingPurchased++;
    checkAchievements();
    game.cookiesPerSecond = buildings.reduce((total, item) => {
        const count = game.buildings[item.id] || 0;
        return total + count * item.cps;
    }, 0);

    updateDisplay();
    renderShop();
}

upgradeItems.addEventListener("click", event => {
    const button = event.target.closest(".buy-button");
    if (!button) return;
    const upgradeId = button.dataset.upgradeId;
    buyUpgrade(upgradeId);
});

function buyUpgrade(upgradeId) {
    const upgrade = upgrades.find(item => item.id === upgradeId);
    if (!upgrade) return;
    if (game.purchasedUpgrades.includes(upgradeId)) return;
    if (game.cookies < upgrade.price) return;

    game.cookies -= upgrade.price;
    game.clickPower *= upgrade.multiplier;
    game.purchasedUpgrades.push(upgradeId);

    updateDisplay();
    renderUpgrades();
}

function updateUpgradeButtons() {
    document.querySelectorAll("[data-upgrade-id]").forEach(button => {
        const upgrade = upgrades.find(item => 
            item.id === button.dataset.upgradeId
        );

        if (!upgrade) return;

        button.disabled = game.cookies < upgrade.price;
    });
}

function saveGame() {
    localStorage.setItem(SAVE_KEY, JSON.stringify(game));
    saveStatus.textContent = "Game saved successfully!";
}

function loadGame() {
    const savedGame = localStorage.getItem(SAVE_KEY);

    if(!savedGame) {
        return;
    }

    try {
        const data = JSON.parse(savedGame);
        Object.assign(game, data);
        game.buildings = game.buildings || {};
        game.purchasedUpgrades = game.purchasedUpgrades || [];
        game.unlockedAchievements = game.unlockedAchievements || [];

        game.cookiesPerSecond = buildings.reduce((total, building) => {
            const owned = game.building[building.id] || 0;
            return total + owned * building.cps;
        }, 0);

        saveStatus.textContent = "Previous save loaded!";
    } catch (error) {
        console.error("Could not load save:", error);
        saveStatus.textContent = "Your save could not be loaded.";
    }
}

saveButton.addEventListener("click", () => {
    saveGame();
});

resetButton.addEventListener("click", () => {
    const confirmed = confirm(
        "Are you sure you want to reset your entire bakery?"
    );

    if (!confirmed) return;

    localStorage.removeItem(SAVE_KEY);
    game.cookies = 0;
    game.cookiesPerSecond = 0;
    game.totalClicks = 0;
    game.totalCookiesEarned = 0;
    game.totalBuildingPurchased = 0;
    game.clickPower = 1;
    game.buildings = {};
    game.purchasedUpgrades = [];
    game.unlockedAchievements = [];
    renderShop();
    renderUpgrades();
    renderAchievements();
    updateDisplay();
    saveStatus.textContent= "Your bakery has been reset!";
});

loadGame();
updateDisplay();
renderShop();
renderUpgrades();
renderAchievements();

setInterval(() => {
    game.cookies += game.cookiesPerSecond / 10;
    game.totalCookiesEarned += game.cookiesPerSecond / 10;
    checkAchievements();
    updateDisplay();
}, 100);

setInterval(() => {
    saveGame();
}, 5000);

