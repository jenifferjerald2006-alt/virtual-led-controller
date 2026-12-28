let isON = false;
let count = 0;

function toggleLED() {

    const led = document.getElementById("led");
    const status = document.getElementById("status");
    const button = document.getElementById("toggleBtn");
    const state = document.getElementById("state");
    const counter = document.getElementById("count");

    isON = !isON;

    if (isON) {
        led.classList.add("on");
        status.innerText = "LED is ON";
        button.innerText = "Turn OFF";
        state.innerText = "ON";
        count++;
    } else {
        led.classList.remove("on");
        status.innerText = "LED is OFF";
        button.innerText = "Turn ON";
        state.innerText = "OFF";
    }

    counter.innerText = count;
}

function resetLED() {

    isON = false;
    count = 0;

    document.getElementById("led").classList.remove("on");
    document.getElementById("status").innerText = "LED is OFF";
    document.getElementById("toggleBtn").innerText = "Turn ON";
    document.getElementById("state").innerText = "OFF";
    document.getElementById("count").innerText = "0";
}
