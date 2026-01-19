
const toBack = document.getElementById("agi-back-btn");

toBack.addEventListener("click",()=>{
    try {
        window.history.back();
    } catch (error) {
       console.log("Page not found");
        
    }
});
