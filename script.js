let backgroundColors = ["#e75d7c", "#b16cef", "#53cca4", "#efc84d", "#628ef0", "#184b73", "#883e7f", "#ed048b"];
let bgcontainer = document.getElementById("bgcontainer");

function changeColor() {
    let randomIndex = Math.floor(Math.random() * backgroundColors.length);
    bgcontainer.style.backgroundColor = backgroundColors[randomIndex];
}
