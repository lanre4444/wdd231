// home page: featured packages and the industry panel
import { getSolutions, formatPrice } from './main.js';

const featuredBox = document.querySelector('#featured');
const panelRows = document.querySelector('#panel-rows');
const panelCaption = document.querySelector('#panel-caption');
const solutions = await getSolutions();

// show 4 mobile packages
const mobileSolutions = solutions
    .filter((item) => item.platform.includes('Mobile'))
    .slice(0, 4);

featuredBox.innerHTML = mobileSolutions
    .map(
        (item) => `
    <article class="card">
      <span class="badge">${item.industry}</span>
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <p class="price">${formatPrice(item.price)} <small>/ month</small></p>
      <p class="meta">${item.platform}</p>
    </article>`
    )
    .join('');

// count the packages in each industry
const counts = solutions.reduce((totals, item) => {
    totals[item.industry] = (totals[item.industry] || 0) + 1;
    return totals;
}, {});
const industries = Object.entries(counts);
const biggest = Math.max(...industries.map(([, count]) => count));

panelRows.innerHTML = industries
    .map(
        ([name, count]) => `
    <div class="panel-row">
      <span class="row-name">${name}</span>
      <span class="track"><span class="fill" style="width:${(count / biggest) * 100}%"></span></span>
      <span class="row-count">${count}</span>
    </div>`
    )
    .join('');

panelCaption.textContent = `${solutions.length} packages across ${industries.length} categories`;