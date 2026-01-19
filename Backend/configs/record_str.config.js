const push = document.getElementById("push-value");
const pull = document.getElementById("pull-value");
const abs = document.getElementById("abs-value");
const squats = document.getElementById("squats-value");

const submitBtn = document.getElementById("str-submit-btn");

submitBtn.addEventListener("click",()=>{
    const pushValue = push.value;
    const pullValue = pull.value;
    const absValue = abs.value;
    const squatsValue = squats.value;

    localStorage.setItem("pushups",pushValue);
    localStorage.setItem("pullups",pullValue);
    localStorage.setItem("abs",absValue);
    localStorage.setItem("squats",squatsValue);
});