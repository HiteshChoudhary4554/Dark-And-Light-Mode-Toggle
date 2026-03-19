const toggleBtn = document.querySelector(".SwitchToggle");
const circle = document.querySelector(".ball");
const body = document.querySelector("body")


function toggleBtnFunc() {
    toggleBtn.classList.toggle("toggleSwitchOn")
    circle.classList.toggle("circleMove")
    body.classList.toggle("dark")
    console.log(toggleBtn.classList);
    console.log(circle.classList);
    
}

toggleBtn.addEventListener("click",toggleBtnFunc)