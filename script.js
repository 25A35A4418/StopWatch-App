let startTime;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateTime() {

    const currentTime = Date.now() - startTime + elapsedTime;

    const hours = Math.floor(currentTime / 3600000);
    const minutes = Math.floor((currentTime % 3600000) / 60000);
    const seconds = Math.floor((currentTime % 60000) / 1000);
    const milliseconds = currentTime % 1000;

    display.textContent =
        `${String(hours).padStart(2, '0')}:` +
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}:` +
        `${String(milliseconds).padStart(3, '0')}`;
}

document.getElementById("start").addEventListener("click", () => {

    if (!timerInterval) {
        startTime = Date.now();

        timerInterval = setInterval(() => {
            updateTime();
        }, 10);
    }
});

document.getElementById("pause").addEventListener("click", () => {

    if (timerInterval) {
        clearInterval(timerInterval);

        elapsedTime += Date.now() - startTime;

        timerInterval = null;
    }
});

document.getElementById("reset").addEventListener("click", () => {

    clearInterval(timerInterval);

    timerInterval = null;
    elapsedTime = 0;

    display.textContent = "00:00:00:000";
    laps.innerHTML = "";
});

document.getElementById("lap").addEventListener("click", () => {

    const lapItem = document.createElement("li");

    lapItem.textContent =
        `Lap ${laps.children.length + 1}: ${display.textContent}`;

    laps.appendChild(lapItem);
});