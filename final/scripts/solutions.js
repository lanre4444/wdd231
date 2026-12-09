// solutions page
import { getSolutions, formatPrice } from './main.js';

const solutionList = document.querySelector('#list');
const industryFilter = document.querySelector('#filter');
const detailsModal = document.querySelector('#modal');
const modalContent = document.querySelector('#modal-body');

const allSolutions = await getSolutions();

// get saved items
let shortlist = JSON.parse(localStorage.getItem('shortlist') || '[]');
industryFilter.value = localStorage.getItem('industry') || 'All';

// industry from the home page link
const industryFromLink = new URLSearchParams(window.location.search).get('industry');
if (industryFromLink) industryFilter.value = industryFromLink;

function showSolutions() {
    const visible = allSolutions.filter(
        (item) => industryFilter.value === 'All' || item.industry === industryFilter.value
    );

    solutionList.innerHTML = visible
        .map((item) => {
            const isSaved = shortlist.includes(item.id);
            return `
        <article class="card">
          <span class="badge">${item.industry}</span>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
          <p class="price">${formatPrice(item.price)} <small>/ month</small></p>
          <p class="meta">${item.platform}</p>
          <div class="row">
            <button class="btn" data-info="${item.id}">Details</button>
            <button class="btn alt" data-save="${item.id}" aria-pressed="${isSaved}">
              ${isSaved ? 'Shortlisted' : 'Shortlist'}
            </button>
          </div>
        </article>`;
        })
        .join('');
}

function openDetails(id) {
    const item = allSolutions.find((entry) => entry.id === id);
    modalContent.innerHTML = `
    <h2>${item.name}</h2>
    <p>${item.desc}</p>
    <p>Industry: ${item.industry}<br>
       Platform: ${item.platform}<br>
       Price: ${formatPrice(item.price)} per month</p>`;
    detailsModal.showModal();
}

function toggleShortlist(id) {
    shortlist = shortlist.includes(id)
        ? shortlist.filter((savedId) => savedId !== id)
        : [...shortlist, id];
    localStorage.setItem('shortlist', JSON.stringify(shortlist));
    showSolutions();
}

// clicks on the buttons
solutionList.addEventListener('click', (event) => {
    const { info, save } = event.target.dataset;
    if (info) openDetails(Number(info));
    if (save) toggleShortlist(Number(save));
});

industryFilter.addEventListener('change', () => {
    localStorage.setItem('industry', industryFilter.value);
    showSolutions();
});

document.querySelector('#close').addEventListener('click', () => detailsModal.close());

showSolutions();