let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCount = 0;

const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');

const hoursCircle = document.getElementById('hours-circle');
const minutesCircle = document.getElementById('minutes-circle');
const secondsCircle = document.getElementById('seconds-circle');

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');

const lapList = document.getElementById('lapList');
const lapsContainer = document.getElementById('lapsContainer');

function formatTime(totalSeconds){
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);

    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = seconds.toString().padStart(2, '0');

    return formattedHours + ':' + formattedMinutes + ':' + formattedSeconds;
}

function updateDisplay(totalSeconds){
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);

    hoursElement.textContent = hours.toString().padStart(2, '0');
    minutesElement.textContent = minutes.toString().padStart(2, '0');
    secondsElement.textContent = seconds.toString().padStart(2, '0');

    updateCircleProgress(hoursCircle, hours, 24);
    updateCircleProgress(minutesCircle, minutes, 60);
    updateCircleProgress(secondsCircle, seconds, 60);
}

const circumference = 2 * Math.PI * 52;

function updateCircleProgress(circle, value, max){
    const progress = (value / max) * circumference;
    circle.style.strokeDasharray = `${progress} ${circumference}`;
}

function startTimer(){
    if (isRunning) return;
    isRunning = true;
    const startTime = Date.now() - elapsedTime * 1000;

    timerInterval = setInterval(() => {
        elapsedTime = Math.floor((Date.now() - startTime) / 1000);
        updateDisplay(elapsedTime);
    }, 100);

    startBtn.disabled = true;
    stopBtn.disabled = false;
    lapBtn.disabled = false;
}

function stopTimer(){
    if (!isRunning) return;
    isRunning = false;
    clearInterval(timerInterval);
    timerInterval = null;

    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = false;
}

function resetTimer(){
    stopTimer();
    elapsedTime = 0;
    lapCount = 0;

    updateDisplay(elapsedTime);

    lapList.innerHTML = '';
    lapsContainer.style.display = 'none';

    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;
}

function recordLap(){
    if (!isRunning) return;

    lapCount++;
    const currentTime = formatTime(elapsedTime);

    const lapItem = document.createElement("div");
    lapItem.className = "lap-item";
    lapItem.innerHTML = `
        <span class="lap-number">Lap ${lapCount}</span>
        <span class="lap-time">${currentTime}</span>
    `;

    lapList.insertBefore(lapItem, lapList.firstChild);

    if (lapsContainer.style.display === 'none'){
        lapsContainer.style.display = 'block';
    }
}

function clickEvent(){
    startBtn.addEventListener('click', startTimer);
    stopBtn.addEventListener('click', stopTimer);
    lapBtn.addEventListener('click', recordLap);
    resetBtn.addEventListener('click', resetTimer);
}

document.addEventListener('DOMContentLoaded', () => {
    updateDisplay(elapsedTime);
    clickEvent();
    
    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;
});