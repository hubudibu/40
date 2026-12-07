const button = document.getElementById("hang");

const ctx = new AudioContext();
let buffer = null;   // decoded once
let src = null;

async function load(url) {
  if (buffer) return;
  const res = await fetch(url);
  buffer = await ctx.decodeAudioData(await res.arrayBuffer());
}

function play() {
  src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  src.connect(ctx.destination);
  src.start();
}

function stop() {
  src.stop();
  src.disconnect();
  src = null;
}

button.onclick = async () => {
  await ctx.resume();            // autoplay policy
  if (src) {
    stop();
    button.textContent = 'HANGGAL';
  } else {
    button.disabled = true;      // guard against double-click during load
    await load('ani40loop.mp3');
    button.disabled = false;
    play();
    button.textContent = 'HANG NÉLKÜL';
  }
};

window.addEventListener('pagehide', () => ctx.close());
