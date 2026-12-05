
function updateClock() {
    const clock = document.getElementById("liveClock");

    if (!clock) return;

    clock.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Brussels",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    }).format(new Date());
}

updateClock();
setInterval(updateClock, 1000);
