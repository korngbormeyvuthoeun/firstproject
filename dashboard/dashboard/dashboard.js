// Water Glasses
const glassesMax = 8;
let glassesFilled = 6; // initial value from UI

function updateGlasses() {
    const container = document.getElementById("waterGlasses");
    container.innerHTML = '';
    for (let i = 0; i < glassesMax; i++) {
        let div = document.createElement("div");
        div.className = "glass" + (i < glassesFilled ? " filled" : "");
        container.appendChild(div);
    }
}

document.getElementById("addWaterBtn").onclick = function() {
    if (glassesFilled < glassesMax) glassesFilled++;
    updateGlasses();
};

// Initial load
updateGlasses();

// Log Your Meal Action (basic demo popup)
document.getElementById("logMealBtn").onclick = function() {
    let meal = prompt("Enter your meal or take a photo (this is a demo)","");
    if(meal) alert("Meal logged: " + meal);
};

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("medicationbtn").onclick = function() {
        window.location.href = "../../Medication/medication.html";
    }
});
