const yesBtn=document.getElementById("yesBtn");
const noBtn=document.getElementById("noBtn");
const finalText=document.getElementById("finalText");

noBtn.addEventListener("mouseover",moveButton);
noBtn.addEventListener("click",moveButton);

function moveButton(){

const x=Math.random()*(window.innerWidth-120);

const y=Math.random()*(window.innerHeight-80);

noBtn.style.position="fixed";
noBtn.style.left=x+"px";
noBtn.style.top=y+"px";

}

yesBtn.onclick=()=>{

confetti({
particleCount:250,
spread:120,
origin:{y:.6}
});

setTimeout(()=>{

confetti({
particleCount:150,
angle:60,
origin:{x:0}
});

confetti({
particleCount:150,
angle:120,
origin:{x:1}
});

},500);

finalText.style.display="block";

yesBtn.style.display="none";
noBtn.style.display="none";

};