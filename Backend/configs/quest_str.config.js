const push = document.getElementById("push-rep-value");
const pull = document.getElementById("pull-rep-value");
const abs = document.getElementById("abs-rep-value");
const squats = document.getElementById("squats-rep-value");

const normalMa = Number(localStorage.getItem("ma"))||30;
const divMa = Math.floor(normalMa/2);
const mulMa = Math.floor(normalMa*2);

push.textContent = `${normalMa}reps`;
pull.textContent = `${divMa}reps`;
abs.textContent = `${normalMa}reps`;
squats.textContent = `${mulMa}reps`;

// -------------------------------------------------------------

let dp = Number(localStorage.getItem("dp"))||0;
const checkbox = document.getElementById("dailyCheck");
const STORAGE_KEY = "dailyCheckboxTime";
const ONE_DAY = 24 * 60 * 60 * 1000;


(function init() {
  const savedTime = localStorage.getItem(STORAGE_KEY);

  if (savedTime) {
    const elapsed = Date.now() - parseInt(savedTime);

    if (elapsed < ONE_DAY) {
      checkbox.checked = true;
      checkbox.disabled = true; 
    } else {
      
      localStorage.removeItem(STORAGE_KEY);
      checkbox.checked = false;
      checkbox.disabled = false;
    }
  }
})();


checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    dp += 1;
    localStorage.setItem("dp",JSON.stringify(dp));
    localStorage.setItem(STORAGE_KEY, Date.now());
    checkbox.disabled = true; 
  }
});
