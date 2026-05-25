let currentPage = 1;
let slideIndex = 1;
const totalPhotos = 31;

const music = document.getElementById('birthdayMusic');
const slideImage = document.getElementById('slideImage');
const photoNo = document.getElementById('photoNo');
let slideTimer = null;

document.addEventListener('DOMContentLoaded', () => {
document.getElementById("startBtn").onclick = startWebsite;
const playBtn = document.getElementById('playBtn');
const stopBtn = document.getElementById('stopBtn');

if(playBtn){
    playBtn.addEventListener('click', playMusic);
}

if(stopBtn){
    stopBtn.addEventListener('click', stopMusic);
}
  document.getElementById('memoriesBtn').addEventListener('click', () => { nextPage(3); startSlideshow(); });
  document.getElementById('prevBtn').addEventListener('click', prevPhoto);
  document.getElementById('nextBtn').addEventListener('click', nextPhoto);
  document.getElementById('finalBtn').addEventListener('click', () => { nextPage(4); fireworks(); });
  document.getElementById('restartBtn').addEventListener('click', () => location.reload());
});

function startWebsite() {

    document.getElementById("personName").innerText = "Kichappa";
    document.getElementById("finalName").innerText = "Kichappa";

    /* Go to second page */
    nextPage(2);

    /* Start typing effect */
    typeMessage("Kichappa");

    /* Auto play music */
    const music = document.getElementById("birthdayMusic");

    music.play()
    .then(() => {
        console.log("Music started");
    })
    .catch((error) => {
        console.log("Autoplay blocked:", error);
    });
}

function nextPage(pageNumber){
  document.getElementById(`page${currentPage}`).classList.remove('active');
  document.getElementById(`page${pageNumber}`).classList.add('active');
  currentPage = pageNumber;
}

function playMusic(){
  music.play().catch(() => alert('Click again to allow music in browser'));
}

function stopMusic(){
  music.pause();
  music.currentTime = 0;
}

function typeMessage(name){
  const text = `Dear ${name}, wishing you a birthday filled with love, laughter, beautiful memories, and endless happiness. This surprise is made specially for you. ❤️`;
  const output = document.getElementById('typedMessage');
  output.textContent = '';
  let i = 0;
  function typing(){
    if(i < text.length){
      output.textContent += text.charAt(i++);
      setTimeout(typing, 45);
    }
  }
  typing();
}

function showPhoto(){
  slideImage.src = `images/bro${slideIndex}.jpg`;
  photoNo.textContent = slideIndex;
}

function nextPhoto(){
  slideIndex = slideIndex >= totalPhotos ? 1 : slideIndex + 1;
  showPhoto();
}

function prevPhoto(){
  slideIndex = slideIndex <= 1 ? totalPhotos : slideIndex - 1;
  showPhoto();
}

function startSlideshow(){
  showPhoto();
  clearInterval(slideTimer);
  slideTimer = setInterval(nextPhoto, 2500);
}

const canvas = document.getElementById('effectsCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function addParticle(x, y, firework=false){
  particles.push({
    x, y,
    vx: firework ? (Math.random() - .5) * 9 : (Math.random() - .5) * 1.5,
    vy: firework ? (Math.random() - .5) * 9 : Math.random() * 2 + 1,
    size: Math.random() * 12 + 8,
    life: firework ? 80 : 180,
    type: Math.random() > .5 ? '❤️' : '✨'
  });
}

function heartsBurst(){
  for(let i=0;i<45;i++) addParticle(Math.random()*canvas.width, canvas.height*.25, false);
}

function fireworks(){
  for(let i=0;i<160;i++) addParticle(canvas.width/2, canvas.height/2, true);
}

setInterval(() => addParticle(Math.random()*canvas.width, -20, false), 500);

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach((p, index) => {
    p.x += p.vx; p.y += p.vy; p.life--;
    ctx.globalAlpha = Math.max(p.life/180, .1);
    ctx.font = `${p.size}px Arial`;
    ctx.fillText(p.type, p.x, p.y);
    if(p.life <= 0 || p.y > canvas.height + 40) particles.splice(index,1);
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
animate();
