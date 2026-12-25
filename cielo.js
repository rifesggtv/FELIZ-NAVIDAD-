"use strict";

const cielo = document.querySelector("#cielo");
const estrellas = document.querySelector("#estrellas");
const trazos = document.querySelector("#trazos");
const luceros = document.querySelector("#luceros");
const carta = document.querySelector("#carta");
const pista = document.querySelector("#pista");
const numero = document.querySelector("#numero");
const frase = document.querySelector("#frase");
const anterior = document.querySelector("#anterior");
const siguiente = document.querySelector("#siguiente");
const cerrar = document.querySelector("#cerrar");
const lectura = document.querySelector("#lectura");

// Posiciones pintadas a mano. Cada punto usa porcentajes del cielo y un tamaño de referencia.
const vertical = [
  [9,24.5,33],[25,22.5,22],[42,26.4,28],[59.5,22.8,23],[75.5,26.2,32],[91.3,22.8,23],
  [79,33.3,23],[92.7,36.5,33],[79.7,41.4,28],[91,47.2,22],[78.6,52.8,30],[92,56.6,23],
  [77.8,60.6,21],[90,65.3,31],[74.5,71.9,24],[61.6,64.1,31],[54,72.4,22],
  [44.3,65.5,23],[32.3,71.3,32],[26.4,63.2,27],[10,69.6,23],[8.2,60.2,31],
  [21,54.9,22],[8.1,49.6,23],[21.8,44.4,31],[8.4,40.5,25],[24.8,35.1,21],[10.3,32.2,30]
];
const horizontal = [
  [8.1,20,45],[15.8,9.7,30],[24.5,18.7,39],[18.6,30.4,32],[30.6,34.2,43],[38.9,27,29],
  [62.4,30.4,34],[73.8,19,45],[81.6,10.5,28],[89.2,23.5,42],[94,36.9,28],[83.2,33.5,33],
  [74.8,41.2,40],[66.1,48.8,28],[76.9,54.4,31],[87.3,49.6,46],[92.4,62.4,30],
  [81.1,66.5,29],[69.4,63.1,46],[59.2,69.3,31],[41.9,68.6,27],[32.6,61.7,41],
  [21,67.4,31],[9.9,59.7,42],[17.4,50.8,30],[7.1,39.1,32],[26.1,45.1,29],[35.6,49.7,32]
];

const clave = "navidad-para-esthefanny-v1";
let leidas = new Set();
try {
  const datos = JSON.parse(localStorage.getItem(clave) || "[]");
  if (Array.isArray(datos)) leidas = new Set(datos.filter(i => Number.isInteger(i) && i >= 0 && i < mensajes.length));
} catch { /* En modo privado se conserva el progreso durante la visita. */ }

let actual = 0;
const botones = mensajes.map((mensaje, i) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "estrella";
  btn.setAttribute("aria-haspopup", "dialog");
  btn.setAttribute("aria-controls", "carta");
  btn.style.setProperty("--giro", ((i * 17 + 2) % 38 - 19) + "deg");
  btn.style.setProperty("--vel", (2.9 + (i * 0.71) % 3) + "s");
  btn.style.setProperty("--inicio", -(i * 0.88 % 6) + "s");
  btn.appendChild(document.createElement("span"));
  btn.addEventListener("click", () => mostrar(i));
  estrellas.append(btn);
  return btn;
});

function marcar() {
  const pendiente = mensajes.findIndex((_, i) => !leidas.has(i));
  botones.forEach((btn, i) => {
    const leida = leidas.has(i);
    btn.classList.toggle("leida", leida);
    btn.classList.toggle("proxima", i === pendiente);
    btn.setAttribute("aria-label", "Estrella " + (i + 1) + " de " + mensajes.length + (leida ? ", leída" : ", por leer"));
  });
  if (leidas.size) pista.textContent = leidas.size === mensajes.length
    ? "Feliz Navidad, mi amor"
    : "Has leído " + leidas.size + " de " + mensajes.length + " estrellas";
}

function mostrar(i) {
  if (i < 0 || i >= mensajes.length) return;
  actual = i;
  leidas.add(i);
  try { localStorage.setItem(clave, JSON.stringify([...leidas])); } catch {}
  marcar();
  numero.textContent = "Estrella " + (i + 1) + " de " + mensajes.length;
  frase.textContent = mensajes[i];
  frase.classList.toggle("larga", mensajes[i].length > 35);
  anterior.disabled = i === 0;
  siguiente.textContent = i === mensajes.length - 1 ? "Volver al cielo" : "Siguiente";
  if (!carta.open) carta.showModal();
  carta.scrollTop = 0;
  if (document.activeElement === anterior && i === 0) siguiente.focus({preventScroll:true});
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && lectura.animate) {
    lectura.animate([{opacity:.35, transform:"translateY(4px)"},{opacity:1, transform:"none"}],
      {duration:220, easing:"ease-out"});
  }
}
cerrar.addEventListener("click", () => carta.close());
anterior.addEventListener("click", () => mostrar(actual - 1));
siguiente.addEventListener("click", () => {
  if (actual === mensajes.length - 1) carta.close();
  else mostrar(actual + 1);
});
carta.addEventListener("click", event => { if (event.target === carta) carta.close(); });
carta.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") mostrar(actual - 1);
  if (event.key === "ArrowRight") mostrar(actual + 1);
});
let origen = null;
lectura.addEventListener("touchstart", e => {
  origen = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
lectura.addEventListener("touchend", e => {
  if (!origen) return;
  const dx = e.changedTouches[0].clientX - origen.clientX;
  const dy = e.changedTouches[0].clientY - origen.clientY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > 1.7 * Math.abs(dy)) mostrar(actual + (dx < 0 ? 1 : -1));
  origen = null;
}, {passive:true});

// El polvo de luz es decorativo. Solo las estrellas doradas tienen zonas táctiles.
function decorar(w, h, movil) {
  let semilla = 1416;
  const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
  const trozos = document.createDocumentFragment();
  const cantidad = Math.min(355, Math.round(70 + w*h/5200));
  for (let i = 0; i < cantidad; i++) {
    const x = azar() * 100, y = azar() * 81;
    if (y < 20 && Math.abs(x - 50) < (movil ? 43 : 26)) continue;
    const brillo = document.createElement("i");
    const grande = i % 11 === 0;
    if (grande) brillo.className = "destello";
    brillo.style.left = x+"%";
    brillo.style.top = y+"%";
    brillo.style.setProperty("--op", .45 + .55 * azar());
    brillo.style.setProperty("--size", (grande ? 6 + azar()*7 : .7 + azar()*1.8) + "px");
    brillo.style.setProperty("--vel", (2.5 + 4 * azar()) + "s");
    brillo.style.setProperty("--inicio", (-7 * azar()) + "s");
    trozos.append(brillo);
  }
  const fugaces = movil ? [[27,30,13],[60,59.5,10]] : [[9,32,10],[78,27,8],[27,59,6.5]];
  for (const [x,y,largo] of fugaces) {
    const estela = document.createElement("span");
    estela.className = "paso";
    estela.style.cssText = "left:"+x+"%;top:"+y+"%;--largo:"+largo+"cqw";
    trozos.append(estela);
  }
  luceros.replaceChildren(trozos);
}

function dibujar() {
  const w = cielo.clientWidth, h = cielo.clientHeight;
  const movil = w < h || w < 730;
  const escala = movil ? Math.max(.87, Math.min(w / 390, h / 810, 1.36)) :
    Math.max(.79, Math.min(w / 1250, h / 855, 1.42));
  const mapa = movil ? vertical : horizontal;
  const puntos = mapa.map(([x,y,t]) => [x*w/100,y*h/100,t*escala]);
  botones.forEach((boton, i) => {
    const [x, y, tam] = puntos[i];
    const cerca = Math.min(...puntos.map(([a,b],j) => j === i ? Infinity : Math.hypot(a-x,b-y)));
    const area = Math.max(44, Math.min(cerca - 1, Math.max(51,tam+21)));
    boton.style.left = x + "px";
    boton.style.top = y + "px";
    boton.style.setProperty("--ancho", tam + "px");
    boton.style.setProperty("--area", area + "px");
  });
  // Hilos de luz discontinuos, con huecos alrededor de cada estrella.
  const grupos = movil ?
    [[1,2,3],[4,5,7],[8,9],[10,11,13],[14,15,16],[17,18,19],[20,22,21],[23,24,25],[26,28,27]] :
    [[1,2,3,4],[5,6],[7,8,9],[10,11,12,13],[14,15,16],[17,18,19,20],[21,22,23],[24,25,26],[27,28]];
  let curvas = "";
  for (const grupo of grupos) {
    for (let j=1; j<grupo.length; j++) {
      const [x1,y1,s1] = puntos[grupo[j-1]-1];
      const [x2,y2,s2] = puntos[grupo[j]-1];
      const dx = x2-x1, dy = y2-y1, d = Math.hypot(dx,dy);
      const arco = ((grupo[0]+j)%2===1 ? 1 : -1) * .115;
      const a = (s1*.46+3)/d, b = (s2*.46+3)/d;
      curvas += "M"+(x1+dx*a)+" "+(y1+dy*a)+" Q"+((x1+x2)*.5-dy*arco)+" "+((y1+y2)*.5+dx*arco)+" "+(x2-dx*b)+" "+(y2-dy*b);
    }
  }
  const camino = document.createElementNS("http://www.w3.org/2000/svg","path");
  camino.setAttribute("d",curvas);
  trazos.replaceChildren(camino);
  decorar(w,h,movil);
}
marcar();
dibujar();
if ("ResizeObserver" in window) new ResizeObserver(dibujar).observe(cielo);
else window.addEventListener("resize", dibujar);
