const sprint = document.getElementById("sprint-value");
const jump = document.getElementById("jump-value");

const submitBtn = document.getElementById("agi-submit-btn");

submitBtn.addEventListener("click",()=>{
    const sprintValue = sprint.value;
    const jumpValue = jump.value;

    localStorage.setItem("sprint",sprintValue);
    localStorage.setItem("jump",jumpValue);
});