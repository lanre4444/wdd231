// pick the industry from the solutions page
const industryMap = { Logistics: 'Logistics', Schools: 'School', Clinics: 'Clinic', Hotels: 'Hotel' };
const industryField = document.querySelector('#industry');
const lastBrowsed = localStorage.getItem('industry');

if (industryMap[lastBrowsed]) {
    industryField.value = industryMap[lastBrowsed];
}