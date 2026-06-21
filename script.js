const hourEl = document.getElementById("hour");
const minuteEl = document.getElementById("minute");
const secondsEl = document.getElementById("seconds");
const ampmEl = document.getElementById("ampm");

let h;
let m;
let s;
let ampm;
function updateClock(){
    h = new Date().getHours();
    m = new Date().getMinutes();
    s = new Date().getSeconds();
    ampm = "AM";


if(h>=12){
    h = h - 12;
    ampm = "PM";
}
    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

hourEl.innerText = h;
minuteEl.innerText = m;
secondsEl.innerText = s;
ampmEl.innerText = ampm;

setTimeout(() => {
    updateClock();
}, 1000);
}

updateClock();
