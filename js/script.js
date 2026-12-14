
/* =====================================
   DISCOVER LONDON - JAVASCRIPT
   Vanilla JavaScript / DOM Manipulation
===================================== */

"use strict";

// ATTRACTION DATA

const attractions = [
    {
        id: 1,
        name: "Big Ben",
        category: "landmark",
        area: "Westminster",
        image: "images/big-ben.jpg",
        description: "One of London's most recognisable landmarks.",
        details: "Big Ben is the famous nickname of the Great Bell at the Palace of Westminster. Visitors can admire its impressive Gothic architecture from outside."
    },
    {
        id: 2,
        name: "London Eye",
        category: "landmark",
        area: "South Bank",
        image: "images/london-eye.jpg",
        description: "Enjoy spectacular views across London.",
        details: "The London Eye is a giant observation wheel on the South Bank of the River Thames. It offers panoramic views of the capital."
    },
    {
        id: 3,
        name: "Tower Bridge",
        category: "landmark",
        area: "Tower Hamlets",
        image: "images/tower-bridge.jpg",
        description: "Discover an iconic Victorian bascule bridge.",
        details: "Tower Bridge is one of London's most recognisable river crossings. Visitors can admire its architecture and explore its exhibition."
    },
    {
        id: 4,
        name: "Buckingham Palace",
        category: "landmark",
        area: "Westminster",
        image: "images/buckingham-palace.jpg",
        description: "Explore the famous royal residence.",
        details: "Buckingham Palace is the official London residence of the British monarch. The Changing of the Guard is a popular attraction."
    },
    {
        id: 5,
        name: "British Museum",
        category: "museum",
        area: "Bloomsbury",
        image: "images/british-museum.jpg",
        description: "Explore fascinating history and world cultures.",
        details: "The British Museum houses collections covering human history, art and culture from around the world."
    },
    {
        id: 6,
        name: "Hyde Park",
        category: "park",
        area: "Westminster",
        image: "images/hyde-park.jpg",
        description: "Relax in one of London's beautiful parks.",
        details: "Hyde Park is a large green space offering walking routes, open areas, gardens and recreational activities."
    },
    {
        id: 7,
        name: "Covent Garden",
        category: "shopping",
        area: "West End",
        image: "images/covent-garden.jpg",
        description: "Discover shopping, restaurants and street performers.",
        details: "Covent Garden is a lively district known for its market, shopping, restaurants, theatres and street entertainment."
    },
    {
        id: 8,
        name: "Tate Modern",
        category: "museum",
        area: "Bankside",
        image: "images/tate-modern.jpg",
        description: "Discover modern and contemporary art.",
        details: "Tate Modern is a major art gallery located in a former power station on London's South Bank."
    }
];

// LOCAL STORAGE

const STORAGE_KEY = "discoverLondonFavourites";

function getFavourites() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        return Array.isArray(saved)
            ? saved.filter(id =>
                Number.isInteger(id) &&
                attractions.some(place => place.id === id)
            )
            : [];
    } catch (error) {
        return [];
    }
}

function saveFavourites(favourites) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favourites)
    );
}

// UPDATE FAVOURITE COUNT

function updateFavouriteCount() {
    const count = getFavourites().length;

    const counter = document.getElementById(
        "favourite-count"
    );

    if (counter) {
        counter.textContent = count;
    }
}

// CREATE ATTRACTION CARD

function createCard(place) {
    const favourites = getFavourites();

    const isFavourite = favourites.includes(place.id);

    const card = document.createElement("article");
    card.className = "attraction-card";

    const image = document.createElement("img");
    image.src = place.image;
    image.alt = place.name;
    image.loading = "lazy";

    image.onerror = function () {
        this.style.display = "none";
    };

    const content = document.createElement("div");
    content.className = "card-content";

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = place.category;

    const heading = document.createElement("h3");
    heading.textContent = place.name;

    const description = document.createElement("p");
    description.textContent = place.description;

    const location = document.createElement("p");
    location.textContent = "Location: " + place.area;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const detailsButton = document.createElement("button");
    detailsButton.className = "details-btn";
    detailsButton.textContent = "View Details";

    detailsButton.addEventListener("click", function () {
        showDetails(place.id);
    });

    const favouriteButton = document.createElement("button");
    favouriteButton.className = "favourite-btn";

    favouriteButton.textContent = isFavourite
        ? "♥ Saved"
        : "♡ Add to Favourites";

    favouriteButton.setAttribute(
        "aria-pressed",
        String(isFavourite)
    );

    favouriteButton.addEventListener("click", function () {
        toggleFavourite(place.id);
    });

    actions.append(detailsButton, favouriteButton);

    content.append(
        category,
        heading,
        description,
        location,
        actions
    );

    card.append(image, content);

    return card;
}

// DISPLAY ATTRACTIONS

function displayAttractions(list, containerId) {
    const container = document.getElementById(containerId);

    if (!container) return;

    container.replaceChildren();

    if (list.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No attractions found. Try another search.";
        container.appendChild(message);
        return;
    }

    list.forEach(function (place) {
        container.appendChild(createCard(place));
    });
}

// ADD AND REMOVE FAVOURITES

function toggleFavourite(id) {
    let favourites = getFavourites();

    if (favourites.includes(id)) {
        favourites = favourites.filter(
            favouriteId => favouriteId !== id
        );
    } else {
        favourites.push(id);
    }

    saveFavourites(favourites);

    updateFavouriteCount();

    displayAttractions(
        attractions,
        "featured-attractions"
    );

    filterAndDisplayAttractions();

    displayFavourites();
}

// SHOW ATTRACTION DETAILS

function showDetails(id) {
    const place = attractions.find(
        attraction => attraction.id === id
    );

    if (!place) return;

    const dialog = document.getElementById(
        "details-dialog"
    );

    const content = document.getElementById(
        "details-content"
    );

    if (!dialog || !content) return;

    content.replaceChildren();

    const image = document.createElement("img");
    image.src = place.image;
    image.alt = place.name;

    const heading = document.createElement("h2");
    heading.textContent = place.name;

    const category = document.createElement("p");
    category.textContent = "Category: " + place.category;

    const location = document.createElement("p");
    location.textContent = "Area: " + place.area;

    const description = document.createElement("p");
    description.textContent = place.details;

    content.append(
        image,
        heading,
        category,
        location,
        description
    );

    if (typeof dialog.showModal === "function") {
        dialog.showModal();
    }
}

// CLOSE DETAILS

const closeButton = document.getElementById("close-details");
const detailsDialog = document.getElementById("details-dialog");

if (closeButton && detailsDialog) {
    closeButton.addEventListener("click", function () {
        detailsDialog.close();
    });

    detailsDialog.addEventListener("click", function (event) {
        if (event.target === detailsDialog) {
            detailsDialog.close();
        }
    });
}

// SEARCH AND CATEGORY FILTER

function filterAndDisplayAttractions() {
    const searchInput = document.getElementById(
        "search-input"
    );

    const categoryFilter = document.getElementById(
        "category-filter"
    );

    if (!searchInput || !categoryFilter) return;

    const keyword = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filtered = attractions.filter(function (place) {
        const matchesSearch =
            place.name.toLowerCase().includes(keyword) ||
            place.description.toLowerCase().includes(keyword) ||
            place.area.toLowerCase().includes(keyword) ||
            place.category.toLowerCase().includes(keyword);

        const matchesCategory =
            selectedCategory === "all" ||
            place.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayAttractions(
        filtered,
        "attractions-container"
    );

    const results = document.getElementById("results-count");

    if (results) {
        results.textContent =
            filtered.length + " attraction(s) found.";
    }
}

// DISPLAY FAVOURITES

function displayFavourites() {
    const container = document.getElementById(
        "favourites-container"
    );

    if (!container) return;

    const favourites = getFavourites();

    const savedPlaces = attractions.filter(
        place => favourites.includes(place.id)
    );

    displayAttractions(
        savedPlaces,
        "favourites-container"
    );

    const total = document.getElementById(
        "favourites-total"
    );

    if (total) {
        total.textContent =
            "You have saved " +
            savedPlaces.length +
            " attraction(s).";
    }
}

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const feedback = document.getElementById("form-feedback");

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !subject || !message) {
            feedback.textContent =
                "Please complete all the fields.";

            feedback.style.color = "#a12626";
            return;
        }

        if (!emailPattern.test(email)) {
            feedback.textContent =
                "Please enter a valid email address.";

            feedback.style.color = "#a12626";
            return;
        }

        feedback.textContent =
            "Thank you, " + name +
            ". We get back to you shortly.";

        feedback.style.color = "#176b39";

        contactForm.reset();
    });
}

// HOME PAGE FEATURED ATTRACTIONS

const featuredContainer = document.getElementById(
    "featured-attractions"
);

if (featuredContainer) {
    displayAttractions(
        attractions.slice(0, 3),
        "featured-attractions"
    );
}

// INITIALISE ATTRACTIONS PAGE

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

if (searchInput) {
    searchInput.addEventListener(
        "input",
        filterAndDisplayAttractions
    );
}

if (categoryFilter) {
    categoryFilter.addEventListener(
        "change",
        filterAndDisplayAttractions
    );
}

if (document.getElementById("attractions-container")) {
    filterAndDisplayAttractions();
}

// INITIALISE FAVOURITES PAGE

displayFavourites();

// INITIALISE HEADER COUNT

updateFavouriteCount();





/* =================================
   HAMBURGER MENU FUNCTIONALITY
================================= */

const menuToggle = document.getElementById("menu-toggle");
const mainNavigation = document.getElementById("main-navigation");

if (menuToggle && mainNavigation) {

    menuToggle.addEventListener("click", function () {

        const isOpen = mainNavigation.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu when a navigation link is selected

    mainNavigation.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            mainNavigation.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

}
