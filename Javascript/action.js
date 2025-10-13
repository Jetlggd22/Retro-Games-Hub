let targetDate = new Date("April 20, 2025 00:00:00").getTime();
let interval;

function Countdown() {
    let now = new Date().getTime();
    let remainingTime = targetDate - now;
    let actionElement = document.getElementById("action");

    if (remainingTime < 0) {
        actionElement.innerHTML = "Action has ended";
        actionElement.style.color = "red";
        clearInterval(interval); 
        return;
    }
    

    let days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
    let hours = Math.floor((remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);

    actionElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;

    if (days <= 4 && remainingTime > 0) {
        actionElement.style.color = "blue";
    } else {
        actionElement.style.color = "red"; 
    }
}

Countdown(); 
interval = setInterval(Countdown, 1000);
