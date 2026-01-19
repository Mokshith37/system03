let strength = Number(localStorage.getItem("strength"))||0;
let agility = Number(localStorage.getItem("agility"))||0;
let maxAbility = Number(localStorage.getItem("ma"))||30;
const calLevel = Number(localStorage.getItem("calLevel"))||1;
const comLevel = Number(localStorage.getItem("comLevel"))||1;
const dp = Number(localStorage.getItem("dp"))||0;


const strengthValue = document.getElementById("str-value");
const agilityValue = document.getElementById("agi-value");
const calLevelValue = document.getElementById("cal-level");
const comLevelValue = document.getElementById("com-level");
const dpValue = document.getElementById("dp-value");

strengthValue.textContent = strength;
agilityValue.textContent = agility;
calLevelValue.textContent = calLevel;
comLevelValue.textContent = comLevel;
dpValue.textContent = dp;



// ------------------------------------------------------------------

function setStrength (push,pull,abs,squats)
{
    let str = Math.floor((push+(2*pull)+abs+(squats/2))/4);
    return str;
}

function setAgility (sprintTime,jumpTime)
{
    let sprintScore = Math.floor(100/sprintTime);
    let jumpScore = Math.floor(100/jumpTime);
    
    let agi = Math.floor(((4.5*sprintScore)+(16.5*jumpScore))/2);
    return agi;
}

const pushupsValue = Number(localStorage.getItem("pushups"))||0;
const pullupsValue = Number(localStorage.getItem("pullups"))||0;
const absValue= Number(localStorage.getItem("abs"))||0;
const squatsValue = Number(localStorage.getItem("squats"))||0;

const sprintTime = Number(localStorage.getItem("sprint"))||1000;
const jumpTime = Number(localStorage.getItem("jump"))||1000;


strength = setStrength(pushupsValue,pullupsValue,absValue,squatsValue);
agility = setAgility(sprintTime,jumpTime);

localStorage.setItem("strength",JSON.stringify(strength));
localStorage.setItem("agility",JSON.stringify(agility));

strengthValue.textContent = strength;
agilityValue.textContent = agility;

if (strength >= maxAbility){
    maxAbility += 30;
    localStorage.setItem("ma",JSON.stringify(maxAbility));
}