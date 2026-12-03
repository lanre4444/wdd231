
// Import the place information from the data module
import { places } from "../data/discover.mjs";

// Key used to save the visitor's last visit
const STORAGE_KEY = "chamber-discover-last-visit";

// Number of milliseconds in one day
const DAY_MS = 24 * 60 * 60 * 1000;


// Builds the message displayed to the visitor
function buildMessage(lastVisit, now) {
    // First visit
    if (!lastVisit) {
        return "Welcome! Let us know if you have any questions.";
    }

    // Calculate the time since the previous visit
    const elapsed = now - lastVisit;

    // The visitor returned in less than one day
    if (elapsed >= 0 && elapsed < DAY_MS) {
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
        const saved = Number(localStorage.getItem(STORAGE_KEY));

        // Accept only a valid timestamp that is not in the future
        if (Number.isFinite(saved) && saved > 0 && saved <= now) {
            lastVisit = saved;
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


// Creates the HTML for one place card
function cardMarkup(place) {
    return `
        <article class="place-card" data-id="${place.id}">
            <h2>${place.name}</h2>

            <figure>
                <img
                    src="images/discover/${place.image}"
                    alt="${place.name}"
                    width="300"
                    height="200"
                    loading="lazy"
                    decoding="async"
                >
            </figure>

            <address>${place.address}</address>

            <p>${place.description}</p>

            <button
                type="button"
                data-id="${place.id}"
                aria-label="Learn more about ${place.name}"
            >
                Learn more
            </button>
        </article>
    `;
}


// Sets up the Learn More buttons and details dialog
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

    // Listen for clicks on the place cards
    container.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-id]");

        // Ignore clicks that are not on a Learn More button
        if (!button) {
            return;
        }

        // Find the selected place using its ID
        const place = places.find(
            (item) => item.id === Number(button.dataset.id)
        );

        if (!place) {
            return;
        }

        // Add the selected place information to the dialog
        title.textContent = place.name;
        text.textContent = place.details;

        // Open the dialog
        dialog.showModal();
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


// Render the place cards and initialise the page features
const container = document.querySelector("#places");

if (container) {
    container.innerHTML = places.map(cardMarkup).join("");

    setupDialog(container);
} else {
    console.error("Places container was not found.");
}

// Display the visitor's last-visit message
showVisitMessage();
