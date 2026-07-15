
// generate planet orbits dynamically
(function buildSolarSystem() {
  const planets = [
    {n:"水星",r:80,s:8,c:"#b5a18d",d:8,url:"mercury.html"},
    {n:"金星",r:120,s:12,c:"#e8c382",d:14,url:"venus.html"},
    {n:"地球",r:170,s:13,c:"#4a90e2",d:20,url:"earth.html"},
    {n:"火星",r:220,s:10,c:"#c1502e",d:30,url:"mars.html"},
    {n:"木星",r:290,s:28,c:"#d4a574",d:60,url:"jupiter.html"},
    {n:"土星",r:360,s:24,c:"#e8d29c",d:90,url:"saturn.html"},
    {n:"天王星",r:430,s:16,c:"#9fd6e2",d:130,url:"uranus.html"},
    {n:"海王星",r:500,s:15,c:"#4060c8",d:180,url:"neptune.html"},
  ];
  const ss = document.getElementById("solar-system");
  if (!ss) return;
  planets.forEach(p => {
    const orb = document.createElement("div");
    orb.className = "orbit";
    orb.style.width = orb.style.height = (p.r * 2) + "px";
    ss.appendChild(orb);
    const host = document.createElement("a");
    host.className = "orbit-host";
    host.href = p.url;
    host.style.setProperty("--dur", p.d + "s");
    const ball = document.createElement("div");
    ball.className = "planet-ball";
    ball.style.setProperty("--r", p.r + "px");
    ball.style.setProperty("--c", p.c);
    ball.style.setProperty("--size", p.s + "px");
    ball.innerHTML = `<span class="label">${p.n}</span>`;
    host.appendChild(ball);
    ss.appendChild(host);
  });
})();

// story carousel
(function carousel() {
  const track = document.getElementById("carousel-track");
  if (!track) return;
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  let offset = 0;
  function step(dir) {
    const w = track.parentElement.clientWidth;
    const total = track.scrollWidth;
    offset += dir * (w - 80);
    offset = Math.max(w - total, Math.min(0, offset));
    track.style.transform = "translateX(" + offset + "px)";
  }
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
})();

// gallery lightbox
(function lightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  lb.querySelector(".close").onclick = () => lb.classList.remove("open");
  lb.onclick = (e) => { if (e.target === lb) lb.classList.remove("open"); };
  document.querySelectorAll(".gallery img").forEach(img => {
    img.onclick = () => {
      lb.querySelector("img").src = img.src;
      lb.classList.add("open");
    };
  });
})();
