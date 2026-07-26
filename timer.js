let hour = Number(document.getElementById("hour").textContent);
let minute = Number(document.getElementById("minute").textContent);
let second = Number(document.getElementById("seconds").textContent);
let type = document.getElementById("Type");
let digit = document.getElementById("digit");
let original = digit.textContent;
let alarm = document.getElementById("alarm");
let repeat = null;

function resetToOrignal() {
  let temp = original.split(":");
  hour = Number(temp[0].trim());
  minute = Number(temp[1].trim());
  second = Number(temp[2].trim());
  update();
}

function update() {
  digit.textContent = `${String(hour).padStart(2, "0")} : ${String(minute).padStart(2, "0")} : ${String(second).padStart(2, "0")}`;
}

function countingTimer() {
  if (repeat) return;
  original = digit.textContent;
  repeat = setInterval(function times() {
    if (hour === 0 && minute === 0 && second === 0) {
      clearInterval(repeat);
      resetToOrignal();
      repeat = null;
      alarm.play();
      type.textContent = "finish time";
      return;
    }
    if (second > 0) {
      second--;
    } else if (minute > 0) {
      minute--;
      second = 59;
    } else {
      hour--;
      minute = 59;
      second = 59;
    }
    update();
  }, 1000);
}

function stopTime() {
  clearInterval(repeat);
  repeat = null;
}

function restartTime() {
  clearInterval(repeat);
  repeat = null;
  resetToOrignal();
  update();
}

function addTimer() {
  hour = Number(document.getElementById("hours").value);
  minute = Number(document.getElementById("minutes").value);
  second = Number(document.getElementById("secondModel").value);
  let errHourrange = document.getElementById("hours");
  let errminuterange = document.getElementById("minutes");
  let errSecondrange = document.getElementById("secondModel");

  if (minute > 59) {
    errminuterange.style.border = "2px solid red";
    return;
  }
  if (second > 59) {
    errSecondrange.style.border = "2px solid red";
    return;
  }
  if (hour > 23) {
    errHourrange.style.border = "2px solid red";
    return;
  }

  if (hour == 0 && second == 0 && minute == 0) {
    errHourrange.style.border = "2px solid red";
    errSecondrange.style.border = "2px solid red";
    errminuterange.style.border = "2px solid red";
    return;
  }
  update();
  const modal = bootstrap.Modal.getInstance(
    document.getElementById("exampleModal"),
  );
  modal.hide();
}
