
let seconds = 0;
let interval = null;

const time = document.getElementById("time");
const status = document.getElementById("status");

function updateTime() {

    let minutes = Math.floor(seconds / 6000);
    let secs = Math.floor((seconds % 6000) / 100);
    let milliseconds = seconds % 100;

    time.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0") + "." +
        String(milliseconds).padStart(2, "0");
}

document.getElementById("start").onclick = function() {

    if (interval !== null) return;

    status.textContent = "Running";

    interval = setInterval(function() {
        seconds++;
        updateTime();
    }, 10);
};

document.getElementById("pause").onclick = function() {

    clearInterval(interval);
    interval = null;

    status.textContent = "Paused";
};

document.getElementById("reset").onclick = function() {

    clearInterval(interval);
    interval = null;

    seconds = 0;
    updateTime();

    status.textContent = "Ready";
};