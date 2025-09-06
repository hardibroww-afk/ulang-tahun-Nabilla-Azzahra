// Simple endless runner: cowok mengejar cewek
function initRunner(){
  const canvas = document.getElementById('runner');
  const ctx = canvas.getContext('2d');

  // world
  const GROUND_Y = canvas.height - 40;
  let speed = 6;
  let gravity = 0.7;

  // player (cowok)
  const player = { x: 60, y: GROUND_Y-72, w: 60, h: 72, vy: 0, onGround: true };
  // target (cewek) berlari di depan (hanya untuk tampilan kiri atas)
  const target = { x: canvas.width - 120, y: GROUND_Y-80, w: 60, h: 80 };

  // images
  const imgBoy = new Image(); imgBoy.src = 'images/cowok.png';
  const imgGirl = new Image(); imgGirl.src = 'images/cewek.png';

  // obstacles
  let obstacles = [];
  function spawnObstacle(){
    const h = 30 + Math.random()*40;
    obstacles.push({ x: canvas.width+10, y: GROUND_Y - h, w: 26 + Math.random()*14, h });
  }

  let score = 0;
  let distance = 100; // % jarak: turun perlahan kalau tidak menabrak
  let over = false;
  let win = false;
  let spawnTimer = 0;

  // input: space / tap
  function jump(){
    if(player.onGround){
      player.vy = -13;
      player.onGround = false;
    }
  }
  document.addEventListener('keydown', e=>{ if(e.code==='Space'){ e.preventDefault(); jump(); }});
  canvas.addEventListener('touchstart', e=>{ e.preventDefault(); jump(); }, {passive:false});

  function rectsCollide(a,b){
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function drawGround(){
    ctx.fillStyle = '#ffd7e6';
    ctx.fillRect(0,GROUND_Y,canvas.width, 40);
    // garis
    ctx.strokeStyle = '#ff9fc0';
    ctx.beginPath(); ctx.moveTo(0,GROUND_Y); ctx.lineTo(canvas.width,GROUND_Y); ctx.stroke();
  }

  function drawObstacle(o){
    ctx.fillStyle = '#ff4775';
    ctx.fillRect(o.x, o.y, o.w, o.h);
  }

  function drawPlayer(){
    if(imgBoy.complete && imgBoy.naturalWidth>0){
      ctx.drawImage(imgBoy, player.x, player.y, player.w, player.h);
    }else{
      ctx.fillStyle = '#3b82f6'; ctx.fillRect(player.x, player.y, player.w, player.h);
    }
  }
  function drawGirl(){
    if(imgGirl.complete && imgGirl.naturalWidth>0){
      ctx.drawImage(imgGirl, target.x, target.y, target.w, target.h);
    }else{
      ctx.fillStyle = '#ec4899'; ctx.fillRect(target.x, target.y, target.w, target.h);
    }
  }

  function update(){
    if(over || win) return;

    // physics
    player.y += player.vy;
    player.vy += gravity;
    if(player.y + player.h >= GROUND_Y){
      player.y = GROUND_Y - player.h;
      player.vy = 0; player.onGround = true;
    }

    // obstacles
    spawnTimer -= 1;
    if(spawnTimer <= 0){
      spawnObstacle();
      spawnTimer = 50 + Math.random()*60;
    }
    obstacles.forEach(o => o.x -= speed);
    obstacles = obstacles.filter(o => o.x + o.w > 0);

    // collision
    obstacles.forEach(o => {
      if(rectsCollide({x:player.x,y:player.y,w:player.w,h:player.h}, o)){
        over = true;
        document.getElementById('status').innerText = 'Aduh menabrak 😭 Coba lagi ya!';
      }
    });

    // score + distance mechanic
    score += 1;
    if(score % 30 === 0 && distance > 0) distance -= 1; // makin lama makin dekat
    if(distance <= 0){
      win = true;
      document.getElementById('status').innerText = '🌟 Berhasil! Kamu berhasil menyusul Nabilla. Happy Birthday! 🎂';
    }

    // draw
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // background simple
    ctx.fillStyle = '#fff5fa'; ctx.fillRect(0,0,canvas.width,canvas.height);
    drawGround();
    obstacles.forEach(drawObstacle);
    drawPlayer();
    drawGirl();

    // HUD
    document.getElementById('score').innerText = 'Skor: ' + score;
    document.getElementById('distance').innerText = 'Jarak ke Nabilla: ' + Math.max(0, Math.floor(distance)) + '%';

    if(!over && !win) requestAnimationFrame(update);
  }

  update();
}
