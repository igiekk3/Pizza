/* =====================================================
   MENU – edytuj nazwy, opisy i ceny.
   base: "red" (sos pomidorowy) lub "white" (bez sosu)
   tops: dodatki rysowane na ilustracji pizzy
   photo: (opcjonalnie) ścieżka do Twojego zdjęcia, np. "img/margherita.jpg"
   ===================================================== */
const pizzas = [
  { name: "Margherita", desc: "sos pomidorowy, mozzarella fior di latte, świeża bazylia, oliwa", price: 28, tag: "wegetariańska", base: "red", tops: ["basil", "basil", "basil"] },
  { name: "Marinara", desc: "sos pomidorowy, czosnek, oregano, oliwa extra vergine", price: 24, tag: "wegańska", base: "red", tops: ["garlic", "basil"] },
  { name: "Diavola", desc: "sos pomidorowy, mozzarella, pikantne salami, papryczki chili", price: 36, tag: "ostra", hot: true, base: "red", tops: ["salami", "salami", "salami", "salami", "chili", "chili"] },
  { name: "Prosciutto e Funghi", desc: "sos pomidorowy, mozzarella, szynka, pieczarki", price: 34, base: "red", tops: ["ham", "mushroom", "ham", "mushroom", "ham", "mushroom"] },
  { name: "Quattro Formaggi", desc: "mozzarella, gorgonzola, parmezan, provolone", price: 38, tag: "wegetariańska", base: "white", tops: ["blue", "blue", "blue", "basil"] },
  { name: "Capricciosa", desc: "sos pomidorowy, mozzarella, szynka, pieczarki, karczochy, oliwki", price: 37, base: "red", tops: ["ham", "mushroom", "olive", "olive", "ham", "mushroom", "olive"] },
  { name: "Napoletana", desc: "sos pomidorowy, mozzarella, anchois, kapary, oliwki", price: 35, base: "red", tops: ["olive", "olive", "olive", "olive", "basil"] },
  { name: "Prosciutto e Rucola", desc: "mozzarella, prosciutto crudo, rukola, parmezan, pomidorki koktajlowe", price: 41, base: "white", tops: ["ham", "ham", "ham", "arugula", "arugula", "arugula", "arugula", "arugula"] },
  { name: "Burrata", desc: "sos pomidorowy, burrata, pomidorki, pesto bazyliowe", price: 43, tag: "wegetariańska", base: "red", tops: ["burrata", "basil", "basil", "basil", "basil"] },
  { name: "’Nduja", desc: "sos pomidorowy, mozzarella, pikantna ’nduja, czerwona cebula, miód", price: 40, tag: "ostra", hot: true, base: "red", tops: ["nduja", "nduja", "nduja", "onion", "onion", "onion"] },
  { name: "Gallak Special", desc: "mozzarella, kiełbasa, boczek, cebula, papryka, jajko, sos BBQ", price: 42, base: "red", tops: ["salami", "onion", "pepper", "salami", "onion", "pepper", "ham"] },
  { name: "Calzone", desc: "zapiekany pieróg: ricotta, szynka, mozzarella, sos pomidorowy", price: 36, base: "red", tops: ["ham", "basil", "ham", "basil"] }
];

/* Galeria – żeby pokazać swoje zdjęcie, dodaj pole photo: "img/nazwa.jpg"
   (wgraj zdjęcia do folderu img/ w repozytorium). */
const gallery = [
  { cap: "Piec opalany drewnem", emoji: "🔥", bg: "linear-gradient(135deg,#7a2a12,#d9622b)" },
  { cap: "Świeże składniki", emoji: "🍅", bg: "linear-gradient(135deg,#a31621,#e04a3a)" },
  { cap: "Ciasto dojrzewające 48 h", emoji: "🥖", bg: "linear-gradient(135deg,#a9772f,#e6c27a)" },
  { cap: "Bazylia i oliwa", emoji: "🌿", bg: "linear-gradient(135deg,#1f5a2d,#4f9a55)" },
  { cap: "Pizza prosto z pieca", emoji: "🍕", bg: "linear-gradient(135deg,#3a2418,#8a4a28)" },
  { cap: "Mozzarella i parmezan", emoji: "🧀", bg: "linear-gradient(135deg,#c8982b,#f2d36b)" },
  { cap: "Buon appetito!", emoji: "🍷", bg: "linear-gradient(135deg,#5a1424,#a3294a)" },
  { cap: "Rodzinna atmosfera", emoji: "👨‍🍳", bg: "linear-gradient(135deg,#2a4a6a,#5f8fb5)" }
];

/* ---------- Ilustracja pizzy (SVG) ---------- */
const SPOTS = [[50,26],[69,36],[73,58],[58,74],[38,72],[26,52],[34,32],[52,50],[62,22],[78,46],[44,84],[22,68]];

function topping(type, x, y, i) {
  const r = (i * 47) % 360;
  const g = `transform="translate(${x} ${y}) rotate(${r})"`;
  switch (type) {
    case "basil":   return `<g ${g}><ellipse rx="6.5" ry="3.6" fill="#2f7d32"/><path d="M-6 0H6" stroke="#1d5a22" stroke-width=".7"/></g>`;
    case "arugula": return `<g ${g}><path d="M-7 0Q-3 -6 0 0Q3 -6 7 0Q3 6 0 0Q-3 6 -7 0Z" fill="#5b9a3a"/></g>`;
    case "salami":  return `<g ${g}><circle r="5.8" fill="#a8222c"/><circle cx="-1.8" cy="-1.5" r=".9" fill="#f1b3a8"/><circle cx="2" cy="1.5" r=".9" fill="#f1b3a8"/><circle cx="1" cy="-2.5" r=".7" fill="#f1b3a8"/></g>`;
    case "nduja":   return `<g ${g}><circle r="5" fill="#c43a1b"/><circle r="2.2" fill="#e8663a"/></g>`;
    case "ham":     return `<g ${g}><rect x="-6" y="-3.5" width="12" height="7" rx="3" fill="#efa0a0"/><rect x="-4" y="-1.5" width="6" height="2" rx="1" fill="#f8c4c4"/></g>`;
    case "mushroom":return `<g ${g}><path d="M-6 1.5Q-6 -5 0 -5Q6 -5 6 1.5Z" fill="#e9dcc2"/><rect x="-1.8" y="1.2" width="3.6" height="4" rx="1" fill="#d6c6a2"/></g>`;
    case "olive":   return `<g ${g}><circle r="3.6" fill="#2b2b2b"/><circle r="1.3" fill="#faf0cf"/></g>`;
    case "chili":   return `<g ${g}><path d="M-6 0Q0 -4 6 1Q0 3 -6 0Z" fill="#d1121f"/></g>`;
    case "garlic":  return `<g ${g}><ellipse rx="3" ry="2" fill="#fff6dc"/></g>`;
    case "blue":    return `<g ${g}><path d="M-5 -2Q0 -6 5 -2Q6 3 0 4Q-6 3 -5 -2Z" fill="#c7d6de"/><circle cx="-1" cy="0" r=".8" fill="#6b8da5"/><circle cx="2" cy="1" r=".8" fill="#6b8da5"/></g>`;
    case "onion":   return `<g ${g}><path d="M-6 0Q0 -7 6 0" fill="none" stroke="#a23e7a" stroke-width="1.6" stroke-linecap="round"/></g>`;
    case "pepper":  return `<g ${g}><path d="M-6 0Q0 -6 6 0" fill="none" stroke="#e8a020" stroke-width="2" stroke-linecap="round"/></g>`;
    case "burrata": return `<g ${g}><circle r="9" fill="#fffdf4"/><circle cx="-2" cy="-2" r="3" fill="#fff" opacity=".8"/></g>`;
    default: return "";
  }
}

function pizzaSVG(p) {
  const sauce = p.base === "white" ? "#f6e6b4" : "#c93a22";
  const tops = p.tops.map((t, i) => {
    const [x, y] = SPOTS[i % SPOTS.length];
    return topping(t, x, y, i);
  }).join("");
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name}">
    <circle cx="50" cy="50" r="49" fill="#d89a4a"/>
    <circle cx="50" cy="50" r="46" fill="#ecc27a"/>
    <circle cx="50" cy="50" r="41" fill="${sauce}"/>
    <circle cx="50" cy="50" r="38" fill="#f8de8a" opacity="${p.base === "white" ? ".55" : ".85"}"/>
    <g fill="#fff7d0" opacity=".7"><circle cx="40" cy="42" r="6"/><circle cx="62" cy="58" r="7"/><circle cx="55" cy="35" r="5"/><circle cx="35" cy="62" r="5"/></g>
    ${tops}
  </svg>`;
}

/* ---------- Hero ---------- */
document.getElementById("hero-art").innerHTML = pizzaSVG(
  { name: "Pizza", base: "red", tops: ["basil","salami","olive","mushroom","basil","salami","olive","basil","ham","mushroom","olive","basil"] }
);

/* ---------- Menu ---------- */
document.getElementById("menu-grid").innerHTML = pizzas.map(p => `
  <article class="pizza">
    <div class="pizza-img">${p.photo ? `<img src="${p.photo}" alt="${p.name}" loading="lazy">` : pizzaSVG(p)}</div>
    <div class="pizza-body">
      <div class="pizza-head"><h3>${p.name}</h3><span class="price">${p.price} zł</span></div>
      <p>${p.desc}</p>
      ${p.tag ? `<span class="tag ${p.hot ? "hot" : ""}">${p.tag}</span>` : ""}
    </div>
  </article>
`).join("");

/* ---------- Galeria ---------- */
document.getElementById("gallery").innerHTML = gallery.map(t => `
  <figure class="tile" style="background:${t.bg}">
    ${t.photo ? `<img src="${t.photo}" alt="${t.cap}" loading="lazy">` : `<span>${t.emoji}</span>`}
    <span class="cap">${t.cap}</span>
  </figure>
`).join("");

/* ---------- Menu mobilne ---------- */
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => {
  if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }
});

/* ---------- Animacja pojawiania przy przewijaniu ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
