const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let count = 0;
let intervalID = null;
startBtn.addEventListener("click", () => {
  if (intervalID !== null) return;
  intervalID = setInterval(() => {
    count++;

    let seconds = count % 60;
    let minutes = Math.floor(count / 60) % 60;
    let hours = Math.floor(count / 3600);

    let formattedTime =
      String(hours).padStart(2, "0") +
      ":" +
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0");

    display.innerText = formattedTime;

    if (count === 3600) {
      clearInterval(intervalID);
      intervalID = null;
    }
  }, 1000);
});
resetBtn.addEventListener("click", () => {
  clearInterval(intervalID);
  intervalID = null;
  count = 0;
  display.innerText = "00:00:00";
});
stopBtn.addEventListener("click", () => {
  clearInterval(intervalID);
  intervalID = null;
});
