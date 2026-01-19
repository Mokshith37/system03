const toBack = document.getElementById("btn-to-profile");

toBack.addEventListener("click",()=>{
    try {
        window.history.back();
    } catch (error) {
       console.log("Page not found");
        
    }
});
