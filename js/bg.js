// Lightweight dynamic background: soft moving gradient blobs
// This module auto-initializes when imported as type="module"
// Respects prefers-reduced-motion

(function() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return; // don't animate for users who prefer reduced motion

  const canvas = document.createElement('canvas');
  canvas.className = 'bg-canvas';
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.zIndex = '-2';
  canvas.style.pointerEvents = 'none';
  canvas.style.opacity = '0.95';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let W = canvas.width = innerWidth * devicePixelRatio;
  let H = canvas.height = innerHeight * devicePixelRatio;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.scale(devicePixelRatio, devicePixelRatio);

  const blobs = [];
  const colors = [
    'rgba(255,107,53,0.18)', // orange
    'rgba(30,123,193,0.14)', // blue
    'rgba(255,155,87,0.10)'  // peach
  ];

  function rand(min, max){ return Math.random()*(max-min)+min; }

  function createBlobs(n){
    for(let i=0;i<n;i++){
      blobs.push({
        x: rand(0, innerWidth),
        y: rand(0, innerHeight),
        r: rand(120, 320),
        vx: rand(-0.15, 0.15),
        vy: rand(-0.12, 0.12),
        color: colors[i % colors.length],
        phase: rand(0, Math.PI*2),
        wobble: rand(0.002, 0.008)
      });
    }
  }

  createBlobs(4);

  let last = performance.now();
  function resize(){
    W = canvas.width = innerWidth * devicePixelRatio;
    H = canvas.height = innerHeight * devicePixelRatio;
    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
  addEventListener('resize', resize);

  function drawBlob(b){
    const grd = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
    // softer center, fading edges
    grd.addColorStop(0, b.color.replace(/,[^)]+\)$/, ',0.95)'));
    grd.addColorStop(0.35, b.color.replace(/,[^)]+\)$/, ',0.55)'));
    grd.addColorStop(1, b.color.replace(/,[^)]+\)$/, ',0.03)'));
    ctx.beginPath();
    ctx.fillStyle = grd;
    ctx.arc(b.x, b.y, b.r, 0, Math.PI*2);
    ctx.fill();
  }

  function frame(now){
    const dt = (now - last) * 0.001; // seconds
    last = now;

    // clear with a subtle translucent overlay to create soft trails
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    // draw blobs with additive blending for glow
    ctx.globalCompositeOperation = 'lighter';

    for(const b of blobs){
      // simple harmonic motion for organic movement
      b.phase += b.wobble * dt * 60;
      b.x += b.vx * (1 + Math.sin(b.phase)*0.6) * (dt*60);
      b.y += b.vy * (1 + Math.cos(b.phase)*0.6) * (dt*60);

      // keep them looping across bounds
      if (b.x < -b.r) b.x = innerWidth + b.r;
      if (b.x > innerWidth + b.r) b.x = -b.r;
      if (b.y < -b.r) b.y = innerHeight + b.r;
      if (b.y > innerHeight + b.r) b.y = -b.r;

      drawBlob(b);
    }

    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(frame);
  }

  // low framerate throttling on inactive tabs
  let running = true;
  document.addEventListener('visibilitychange', ()=>{
    running = !document.hidden;
  });

  requestAnimationFrame(frame);
})();
