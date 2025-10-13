const currentDate = new Date();
const options = { weekday: 'long', day: 'numeric', month: 'long' };
let formattedDate = currentDate.toLocaleDateString('sl-SI', options);


formattedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

document.getElementById('currentDate').innerText = formattedDate;