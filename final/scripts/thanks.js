const params = new URLSearchParams(window.location.search);
const resultList = document.querySelector('#result');

resultList.innerHTML = `
  <li>Name: ${params.get('name') || 'Not provided'}</li>
  <li>Email: ${params.get('email') || 'Not provided'}</li>
  <li>Business: ${params.get('business') || 'Not provided'}</li>
  <li>Industry: ${params.get('industry') || 'Not provided'}</li>
  <li>Submitted: ${new Date().toLocaleString()}</li>`;