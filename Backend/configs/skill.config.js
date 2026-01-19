let calLevel = Number(localStorage.getItem("calLevel"))||1;
const maxCalLevel = Object.keys(CAL_LEVELS).length;
let calMoveIndex = Number(localStorage.getItem("calMoveIndex"))||0;
let calSetCount = Number(localStorage.getItem("calSetCount"))||0;
const calMaxSet = 10


let comLevel = Number(localStorage.getItem("comLevel"))||1;
const maxComLevel = Object.keys(COM_LEVELS).length;
let comMoveIndex = Number(localStorage.getItem("comMoveIndex"))||0;
let comSetCount = Number(localStorage.getItem("comSetCount"))||0
const comMaxSet = 100


function setCal (){
    const calMaxMove = CAL_LEVELS[calLevel].length;
    if ((calLevel >= maxCalLevel) && (calMoveIndex==(calMaxMove-1))&&(calSetCount == calMaxSet)){
        return -1
    }
    else{
        if (calMoveIndex == (calMaxMove-1) && (calSetCount == calMaxSet))
        {
            calMoveIndex = 0;
            calSetCount = 0;
            calLevel += 1;
            
        }
        else if (calSetCount == calMaxSet)
        {
            calSetCount = 0;
            calMoveIndex += 1;
            
        }
        calSetCount += 1;
    }
    return {calLevel,calMoveIndex,calSetCount}
}

function setCom (){
    const comMaxMove = COM_LEVELS[comLevel].length;
    if ((comLevel >= maxComLevel) && (comMoveIndex==(comMaxMove-1))&&(comSetCount == comMaxSet)){
        return -1
    }
    else{
        if (comMoveIndex == (comMaxMove-1) && (comSetCount == comMaxSet))
        {
            comMoveIndex = 0;
            comSetCount = 0;
            comLevel += 1;
            
        }
        else if (comSetCount == comMaxSet)
        {
            comSetCount = 0;
            comMoveIndex += 1;
            
        }
        comSetCount += 1;
    }
    return {comLevel,comMoveIndex,comSetCount}
}

// -------------------------------------------------------------------------------------------


const calName = document.getElementById("cal-name");
const calValue = document.getElementById("cal-value");
const calIncreBtn = document.getElementById("cal-incre-btn");

const comName = document.getElementById("com-name");
const comValue = document.getElementById("com-value");
const comIncreBtn = document.getElementById("com-incre-btn");

calName.textContent = CAL_LEVELS[calLevel][calMoveIndex];
calValue.textContent = calSetCount;

comName.textContent = COM_LEVELS[comLevel][comMoveIndex];
comValue.textContent = comSetCount;

calIncreBtn.addEventListener("click",()=>{
    const state= setCal();
    if (state === -1)
    {
        calName.textContent = "Maxed out!"
    }
    else {
        calLevel = state.calLevel;
        calMoveIndex = state.calMoveIndex;
        calSetCount = state.calSetCount;
        localStorage.setItem("calLevel",JSON.stringify(calLevel));
        localStorage.setItem("calMoveIndex",JSON.stringify(calMoveIndex));
        localStorage.setItem("calSetCount",JSON.stringify(calSetCount));

        calName.textContent = CAL_LEVELS[calLevel][calMoveIndex];
        calValue.textContent = calSetCount;
    }

});


comIncreBtn.addEventListener("click",()=>{
    const state= setCom();
    if (state === -1)
    {
        comName.textContent = "Maxed out!"
    }
    else {
        comLevel = state.comLevel;
        comMoveIndex = state.comMoveIndex;
        comSetCount = state.comSetCount;
        localStorage.setItem("comLevel",JSON.stringify(comLevel));
        localStorage.setItem("comMoveIndex",JSON.stringify(comMoveIndex));
        localStorage.setItem("comSetCount",JSON.stringify(comSetCount));

        comName.textContent = COM_LEVELS[comLevel][comMoveIndex];
        comValue.textContent = comSetCount;

    }

});