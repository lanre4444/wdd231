
// Import the place information from the data module
import { places } from "../data/discover.mjs";

// Key used to save the visitor's last visit
const STORAGE_KEY = "chamber-discover-last-visit";

// Number of milliseconds in one day
const DAY_MS = 24 * 60 * 60 * 1000;


// Builds the message displayed to the visitor
function buildMessage(lastVisit, now) {
    // First visit
    if (lastVisit === null) {
        return "Welcome! Let us know if you have any questions.";
    }

    // Calculate the time since the previous visit
    const elapsed = now - lastVisit;

    // The visitor returned in less than one day
    if (elapsed < DAY_MS) {
        return "Back so soon! Awesome!";
    }

    // Calculate the number of complete days since the previous visit
    const days = Math.floor(elapsed / DAY_MS);

    return `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
}


// Reads and updates the visitor's last visit
function showVisitMessage() {
    const box = document.querySelector("#visit-message");
    const message = document.querySelector("#visit-text");
    const closeButton = document.querySelector("#visit-close");

    // Check that the required HTML elements exist
    if (!box || !message || !closeButton) {
        console.error("Visit message elements were not found.");
        return;
    }

    const now = Date.now();
    let lastVisit = null;

    try {
        // Read the previous visit timestamp
        const saved = localStorage.getItem(STORAGE_KEY);
        const timestamp = saved === null ? NaN : Number(saved);

        // Accept only a valid timestamp that is not in the future
        if (
            Number.isFinite(timestamp) &&
            timestamp > 0 &&
            timestamp <= now
        ) {
            lastVisit = timestamp;
        }

        // Save the current visit timestamp
        localStorage.setItem(STORAGE_KEY, String(now));

    } catch (error) {
        // Storage may be unavailable because of browser settings
        console.error("localStorage is not available:", error);
    }

    // Display the appropriate visit message
    message.textContent = buildMessage(lastVisit, now);
    box.hidden = false;

    // Allow the visitor to close the message
    closeButton.addEventListener("click", () => {
        box.hidden = true;
    });
}


// Creates one place card using DOM elements
function createPlaceCard(place) {
    const article = document.createElement("article");
    article.className = "place-card";
    article.dataset.id = place.id;

    // Place heading
    const heading = document.createElement("h2");
    heading.textContent = place.name;

    // Place image
    const figure = document.createElement("figure");
    const image = document.createElement("img");

    image.src = `images/discover/${place.image}`;
    image.alt = place.name;
    image.width = 300;
    image.height = 200;
    image.loading = "lazy";
    image.decoding = "async";

    figure.appendChild(image);

    // Place address
    const address = document.createElement("address");
    address.textContent = place.address;

    // Short place description
    const description = document.createElement("p");
    description.textContent = place.description;

    // Learn More button
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.id = place.id;
    button.setAttribute(
        "aria-label",
        `Learn more about ${place.name}`
    );
    button.textContent = "Learn more";

    // Add all elements to the card
    article.append(
        heading,
        figure,
        address,
        description,
        button
    );

    return article;
}


// Displays the selected place in the details dialog
function setupDialog(container) {
    const dialog = document.querySelector("#place-dialog");
    const title = document.querySelector("#place-dialog-title");
    const text = document.querySelector("#place-dialog-text");
    const closeButton = document.querySelector("#place-dialog-close");

    // Check that all required dialog elements exist
    if (!dialog || !title || !text || !closeButton) {
        console.error("Place details dialog elements were not found.");
        return;
    }

    // Listen for clicks on the Learn More buttons
    container.addEventListener("click", (event) => {
        // Make sure the clicked target supports closest()
        if (!(event.target instanceof Element)) {
            return;
        }

        const button = event.target.closest("button[data-id]");

        // Ignore clicks that are not on a Learn More button
        if (!button || !container.contains(button)) {
            return;
        }

        // Find the selected place using its ID
        const place = places.find(
            (item) => item.id === Number(button.dataset.id)
        );

        if (!place) {
            console.error("The selected place could not be found.");
            return;
        }

        // Display the selected place's information
        title.textContent = place.name;
        text.textContent =
            `${place.address}. ${place.description} ${place.details}`;

        // Open the dialog
        if (!dialog.open) {
            dialog.showModal();
        }
    });

    // Close the dialog using its close button
    closeButton.addEventListener("click", () => {
        dialog.close();
    });

    // Close the dialog when the visitor clicks its backdrop
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
}


// Renders all place cards and initialises the page
function displayPlaces() {
    const container = document.querySelector("#places");

    if (!container) {
        console.error("Places container was not found.");
        return;
    }

    // Confirm that the imported data is an array
    if (!Array.isArray(places) || places.length === 0) {
        console.error("No place information is available.");
        return;
    }

    // Clear existing content before rendering
    container.replaceChildren();

    // Create and display each place card
    places.forEach((place) => {
        const card = createPlaceCard(place);
        container.appendChild(card);
    });

    // Activate the Learn More buttons
    setupDialog(container);
}


// Initialise the Discover page
displayPlaces();
showVisitMessage();
