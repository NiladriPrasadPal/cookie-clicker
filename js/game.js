const game = {
    cookies: 0,
    cookiesPerSecond: 0,
    totalClicks: 0,
    clickPower: 1,
    buildings: {}
};

const cookieCount = document.getElementById("cookie-count");
const cpsCount = document.getElementById("cps-count");
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel-content");
const panelTitle = document.getElementById("panel-title");
const cookieButton = document.getElementById("cookie-button");
const floatingLayer = document.getElementById("floating-layer");
const shopItems = document.getElementById("shop-items");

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
        cps: 0.1
    },
    {
        id: "grandma",
        name: "Grandma",
        description: "Baking cookies with love.",
        price: 100,
        cps: 1
    },
    {
        id: "bakery",
        name: "Bakery",
        description: "Fresh cookies from the oven.",
        price: 2500,
        cps: 20
    },
    {
        id: "farm",
        name: "Cookie Farm",
        description: "Growing ingredients for cookies.",
        price: 2500,
        cps: 20
    },
    {
        id: "mine",
        name: "Cookie Mine",
        description: "Digging up delicious resources.",
        price: 12000,
        cps: 90
    },
    {
        id: "factory",
        name: "Factory",
        description: "Mass-producing cookies.",
        price: 65000,
        cps: 400
    },
    {
        id: "lab",
        name: "Cookie Lab",
        description: "Experimenting with new recipes.",
        price: 350000,
        cps: 1800
    },
    {
        id: "planet",
        name: "Cookie Planet",
        description: "A whole planet of cookies.",
        price: 2000000,
        cps: 9000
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

function renderShop() {
    shopItems.innerHTML = buildings.map(building => {
        const owned = game.buildings[building.id] || 0;
        const price = Math.ceil(building.price * Math.pow(1.15, owned));

        return `
            <article class="item-card">
                <div class="item-icon">
                    ${building.name.charAt(0)}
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
    game.cookiesPerSecond = buildings.reduce((total, item) => {
        const count = game.buildings[item.id] || 0;
        return total + count * item.cps;
    }, 0);

    updateDisplay();
    renderShop();
}

updateDisplay();
renderShop();

setInterval(() => {
    game.cookies += game.cookiesPerSecond / 10;

    updateDisplay();
}, 100);

