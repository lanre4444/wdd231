// shared code for all pages

// get the data from the json file
export async function getSolutions() {
    try {
        const response = await fetch('data/solutions.json');
        if (!response.ok) {
            throw new Error(`Could not load solutions (status ${response.status})`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error loading solutions:', error);
        return [];
    }
}

// show price in naira
export const formatPrice = (amount) => `₦${amount.toLocaleString()}`;

// footer year
const yearSpan = document.querySelector('#year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();