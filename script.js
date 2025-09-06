// Musik: user harus klik untuk mengaktifkan (kebijakan autoplay browser)
function playMusic(){
  const bgm = document.getElementById('bgm');
  bgm.play().then(()=>{
    document.getElementById('btnPlay').innerText = '⏸️ Pause Musik';
    document.getElementById('btnPlay').onclick = () => {
      if(!bgm.paused){ bgm.pause(); document.getElementById('btnPlay').innerText='▶️ Putar Musik'; }
      else { bgm.play(); document.getElementById('btnPlay').innerText='⏸️ Pause Musik'; }
    };
  }).catch(()=>{
    alert('Masukkan file musik di folder /music dengan nama lagu.mp3 lalu klik lagi tombol Putar Musik.');
  });
}

function startRunner(){
  // tampilkan area game (logika game ada di game-runner.js)
  document.getElementById('game-wrapper').classList.remove('hidden');
  if(window.__runnerInit) return; // jangan init dua kali
  window.__runnerInit = true;
  if(window.initRunner) window.initRunner();
}
