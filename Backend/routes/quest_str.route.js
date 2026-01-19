const toProfile = document.getElementById("btn-to-profile_str");
const toRecord = document.getElementById("btn-to-record_str");

toProfile.addEventListener("click",()=>{
    try {
        window.history.back();
    } catch (error) {
       console.log("Page not found");
        
    }
});

toRecord.addEventListener("click",()=>{
        try {
            window.location.href = "../../Frontend/pages/record_str.page.html";
        } catch (error) {
            console.log("Page not found");
        }
       
});