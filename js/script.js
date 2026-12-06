
const birthday = new Date(2007, 11, 29);

const ageText = document.getElementById("ageText");
const clock = document.getElementById("liveClock");


function updateAge() {
    const today = new Date();

    let age = today.getFullYear() - birthday.getFullYear();

    const birthdayThisYear = new Date(
        today.getFullYear(),
        birthday.getMonth(),
        birthday.getDate()
    );

    if (today < birthdayThisYear) {
        age--;
    }

    ageText.textContent = age + " years old";
}


function updateBirthdayCountdown() {
    const today = new Date();

    let nextBirthday = new Date(
        today.getFullYear(),
        birthday.getMonth(),
        birthday.getDate()
    );

    if (today >= nextBirthday) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    const difference = nextBirthday - today;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    const birthdayDate = `${birthday.getDate()}th of ${birthday.toLocaleDateString("en-GB", {
        month: "long"
    })}`;

    ageText.textContent =
        `${days} days, ${hours} hours, ${minutes} minutes and ${seconds} seconds until my birthday (${birthdayDate})`;
}


function updateClock() {
    if (!clock) return;

    clock.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Brussels",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    }).format(new Date());
}


ageText.addEventListener("mouseenter", updateBirthdayCountdown);

ageText.addEventListener("mouseleave", updateAge);


function updateEverything() {
    updateClock();

    if (ageText.matches(":hover")) {
        updateBirthdayCountdown();
    }
}

updateAge();
updateEverything();

setInterval(updateEverything, 1000);
