const popupOverlay = document.getElementById('popup-overlay');
const popupVideo = document.getElementById('popupVideo');
const popupMessage = document.getElementById('popupMessage');
const secretPage = document.getElementById('secret-page');

/* DAILY CHANGE ZONE */
const messages = [
  "Sending you a gentle squeeze 💛",
  "You did enough today.",
  "You are allowed to rest.",
  "I’m quietly cheering for you."
];

const videos = [
  "https://media.tenor.com/3pS1aQG9QvAAAAAC/hug-anime.mp4",
  "https://media.tenor.com/7G3nqzZ6JxAAAAAC/cute-bear-hug.mp4"
];

/* CONFETTI */
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function burstConfetti() {
  particles = [];
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.5) * 12,
      size: Math.random() * 6 + 4,
      color: `hsl(${Math.random()*360},100%,60%)`
    });
  }
  animate();
}

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach((p,i)=>{
    p.x+=p.vx;
    p.y+=p.vy;
    p.vy+=0.3;
    ctx.fillStyle=p.color;
    ctx.fillRect(p.x,p.y,p.size,p.size);
    if(p.y>canvas.height) particles.splice(i,1);
  });
  if(particles.length) requestAnimationFrame(animate);
}

function triggerSurprise() {
  burstConfetti();
  popupMessage.innerText = messages[Math.floor(Math.random()*messages.length)];
  popupVideo.src = videos[Math.floor(Math.random()*videos.length)];
  popupVideo.load();
  popupVideo.play().catch(()=>{});
  popupOverlay.classList.add('active');
}

function closePopup() {
  popupOverlay.classList.remove('active');
}

/* SECRET DISCOVERY — intentional */
document.querySelector('.secret-click').addEventListener('click', () => {
  secretPage.style.display = "flex";
});

function closeSecret() {
  secretPage.style.display = "none";
}
