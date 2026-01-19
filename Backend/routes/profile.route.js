const toSkill = document.getElementById("btn-to-skill");
const toQuest = document.getElementById("btn-to-quest");

toSkill.addEventListener("click",()=>{
    try {
        window.location.href = "../../Frontend/pages/skill.page.html";
    } catch (error) {
       console.log("Page not found");
        
    }
});

toQuest.addEventListener("click",()=>{
    const today = new Date().getDay(); 

    if (today >= 1 && today <= 5) {
        try {
            window.location.href = "../../Frontend/pages/quest_str.page.html";
        } catch (error) {
            console.log("Page not found");
        }
    } 
    else {
         try {
            window.location.href = "../../Frontend/pages/quest_agi.page.html";
        } catch (error) {
            console.log("Page not found");
        }
    }    
});