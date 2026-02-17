// this is evet for switch on to anothe like dark to light mode using if-else statement and also changed a color
let modeBtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currMode = "light";

modeBtn.addEventListener("click", () => {
    if (currMode === "light") {
        currMode = "dark";
        // document.querySelector("body").style.backgroundColor = "black";
        // the upper i write a big line for code event it's to time so i will write a outside write a small lone and also give body access 
        body.classList.add("dark");
        body.classList.remove("light");
    } else {
        currMode = "light";
        // document.querySelector("body").style.backgroundColor = "white";
        body.classList.add("light")
        body.classList.remove("dark");
    }
    console.log(currMode);
})