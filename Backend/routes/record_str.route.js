
const toBack = document.getElementById("str-back-btn");

toBack.addEventListener("click",()=>{
    try {
        window.history.back();
    } catch (error) {
       console.log("Page not found");
        
    }
});
