const ctx = new AudioContext();
let src;

async function start(url) {
  const buf = await ctx.decodeAudioData(await (await fetch(url)).arrayBuffer());
  src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  // optional: src.loopStart = 0.0; src.loopEnd = buf.duration;
  src.connect(ctx.destination);
  src.start();
}

// autoplay policy: call from a click/tap handler
const button = document.getElementById("hang");
button.onclick = async () => { await ctx.resume(); start('ani40loop.mp3'); };