const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const tears = document.getElementById("tears");
const hearts = document.getElementById("hearts");
const result = document.getElementById("result");
const sub = document.getElementById("sub");

let noCount = 0;

function moveNo(){
  noCount++;
  const x = Math.random()*65 + 5;
  const y = Math.random()*180 - 70;
  noBtn.style.left = x + "%";
  noBtn.style.transform = `translate(${(Math.random()*40)-20}px,${y}px) rotate(${(Math.random()*20)-10}deg)`;
  sub.textContent = noCount < 3
    ? "Are you sure? 🥺"
    : noCount < 6
    ? "Please don't make the baby cry... 😭"
    : "Okay okay... I get it 😭💔";
  for(let i=0;i<Math.min(noCount*3,24);i++) makeTear();
}
noBtn.addEventListener("mouseenter", moveNo);
noBtn.addEventListener("touchstart", e=>{e.preventDefault();moveNo()});
noBtn.addEventListener("click", moveNo);

function makeTear(){
  const t=document.createElement("span");
  t.className="tear";
  t.style.left=Math.random()*100+"vw";
  t.style.animationDuration=(1.5+Math.random()*2)+"s";
  tears.appendChild(t);
  setTimeout(()=>t.remove(),4000);
}

yesBtn.addEventListener("click",()=>{
  result.classList.remove("hidden");
  for(let i=0;i<45;i++){
    const h=document.createElement("span");
    h.className="heart";
    h.textContent=["❤️","💕","💗","💖","😘"][Math.floor(Math.random()*5)];
    h.style.left=Math.random()*100+"vw";
    h.style.top=(60+Math.random()*45)+"vh";
    h.style.animationDelay=Math.random()*1.2+"s";
    hearts.appendChild(h);
  }
});
