const toProfile = document.getElementById("btn-to-profile_agi");
const toRecord = document.getElementById("btn-to-record_agi");

toProfile.addEventListener("click",()=>{
    try {
        window.history.back();
    } catch (error) {
       console.log("Page not found");
        
    }
});

toRecord.addEventListener("click",()=>{
        try {
            window.location.href = "../../Frontend/pages/record_agi.page.html";
        } catch (error) {
            console.log("Page not found");
        }
       
});