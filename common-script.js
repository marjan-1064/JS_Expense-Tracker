console.log("Script Loaded");
let icon = document.querySelector("#icon");
let myleftside = document.querySelector(".myleftside");

icon.addEventListener("click", () => {

    if (myleftside.style.display === "flex") {
        myleftside.style.display = "none";
    } else {
        myleftside.style.display = "flex";
        
    }

});
