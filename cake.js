const cake = document.getElementById("cake");
const cutLine = document.getElementById("cutLine");
const nextBtn = document.getElementById("nextBtn");
const flames = document.querySelectorAll(".flame");
let cut = false;

cake.addEventListener("click", () => {

if(cut) return;

cut = true;

// Blow out candles
flames.forEach(flame => {
    flame.style.display = "none";
});

// Show cut line
cutLine.style.height = "170px";

    // Small cake animation
    cake.style.transform = "scale(0.96) rotate(-2deg)";

    // Confetti
    confetti({
        particleCount:180,
        spread:100,
        origin:{y:0.6}
    });
// Left Firework
setTimeout(() => {
    confetti({
        particleCount:80,
        angle:60,
        spread:60,
        origin:{x:0}
    });
},300);

// Right Firework
setTimeout(() => {
    confetti({
        particleCount:80,
        angle:120,
        spread:60,
        origin:{x:1}
    });
},600);
const message = document.getElementById("message");

setTimeout(()=>{
    message.style.display="block";
},800);

setTimeout(()=>{
    nextBtn.style.display="inline-block";
},2500);

});

nextBtn.addEventListener("click",()=>{

    window.location.href="last.html";

});