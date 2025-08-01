let count = 0;
let intervalId = null;
const display = document.getElementById('display');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

function updateDisplay() {
    if (display) {
        display.textContent = count;
    }
}

function startCounter() {
    intervalId = setInterval(() => {
        count++;
        updateDisplay();
    }, 1000);
}

function stopCounter() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

stopBtn.addEventListener('click', () => {
    if (intervalId) {
        stopCounter();
        stopBtn.textContent = 'Start';
    } else {
        startCounter();
        stopBtn.textContent = 'Stop';
    }
});

resetBtn.addEventListener('click', () => {
    stopCounter();
    count = 0;
    updateDisplay();
    stopBtn.textContent = 'Start';
});

// Initialize display and start counter on page load
updateDisplay();
startCounter();
