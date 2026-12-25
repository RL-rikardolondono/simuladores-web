/* ================= Aplicaciones por área ================= */
const AREAS = [
  ["empresas","Empresas",["contable-ia","factura-ia","nomina-ia","inventario-ia","agenda-ia","agente-ia","vokkia-empresarial","firma-ia","centinela-ia","gtf","patent-ia"]],
  ["salud","Salud y familia",["clinica-ia","cumple-ia","farmacia-ia","galeno-ia","entrenamiento-clinico-ia","neuroguia","autiscan-ia","familia-salud","gimnasio-ia"]],
  ["educacion","Educación",["colegio-ia","academia-etdh","dondeestudiar-ia","identidad-ia","biblioteca-ia"]],
  ["gobierno","Gobierno y campañas",["gobierno-ia","auditor-ia","estrategia-ia","analisis-electoral-ia"]],
  ["veterinaria","Veterinaria",["veterinaria-ia","quiron-ia","entrenamiento-veterinario-ia"]],
  ["iglesias","Iglesias y fundaciones",["iglesia-ia","e-biblia","radar-ia"]],
  ["lugares","Hoteles, conjuntos y abogados",["hotel-ia","conjunto-ia","diligencia"]]
];
const SIMULADORES = ["osteologia-bovina","anatomia-veterinaria"]; // se muestran en la sección Simuladores
const AREA_SECTOR = {s4:"gobierno",s5:"gobierno",s1:"educacion",s2:"salud",s6:"veterinaria",s3:"empresas",s7:"empresas",s8:"iglesias",s9:"lugares"};
let areaSel = "empresas";
const precioApp = a => a.fromTxt?a.fromTxt:a.yearly?money(a.price)+" al año":a.prepaid?"Activación "+money(a.price):"Desde "+money(a.price)+" al mes";
function areasHTML(){
  const usadas = new Set([...SIMULADORES,...AREAS.flatMap(x=>x[2])]), resto = APPS.filter(a=>!usadas.has(a.id)).map(a=>a.id);
  const L = resto.length ? [...AREAS,["otras","Otras",resto]] : AREAS;
  return `<div class="areas"><div class="areas-nav" role="group" aria-label="Áreas">${L.map(([k,n])=>`<button type="button" data-area="${k}" aria-pressed="${k===areaSel}">${n}</button>`).join("")}</div><div>${L.map(([k,n,ids])=>`<div class="area" id="area-${k}"${k===areaSel?"":" hidden"}><h3>${n}</h3>${ids.map(i=>APPS.find(a=>a.id===i)).filter(Boolean).map(a=>`<a class="app-fila" href="#app-${a.id}"><b>${esc(a.name)}</b><span>${esc(a.promise)}</span><i>${esc(precioApp(a))}</i></a>`).join("")}</div>`).join("")}</div></div>`;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-area]"); if(!b) return; areaSel = b.dataset.area;
  document.querySelectorAll(".areas-nav button").forEach(x=>x.setAttribute("aria-pressed", x.dataset.area===areaSel)); document.querySelectorAll(".area").forEach(x=>x.hidden = x.id!=="area-"+areaSel); });
let SIMS_B = [["tabernaculo","Tabernáculo 3D","El tabernáculo de Moisés por dentro y por fuera"],["viajes-de-pablo","Los viajes de Pablo 3D","Cincuenta ciudades y cuatro viajes"],["linea-del-tiempo","Línea del tiempo viva","De Abraham a hoy en trece épocas"],["wittenberg-1517","Wittenberg 1517","La Reforma vivida desde una imprenta"],["taller-exegesis","Taller de exégesis","Un pasaje excavado capa por capa"]];
const simsB = () => SIMS_B.map(([k,n,d])=>`<a href="https://simuladores.skynetgenesis.com/${esc(k)}/"><img src="https://simuladores.skynetgenesis.com/${esc(k)}/portada.jpg" alt="" width="1200" height="630" loading="lazy"><b>${esc(n)}</b><span>${esc(d)}</span></a>`).join("");
// La lista se actualiza sola desde el sitio de simuladores; si no responde, queda la de arriba
fetch("https://simuladores.skynetgenesis.com/lista.json").then(r=>r.json()).then(l=>{ if(!Array.isArray(l)||l.length<SIMS_B.length) return; SIMS_B = l.filter(x=>/^[a-z0-9-]+$/.test(x.k)).map(x=>[x.k,x.n,x.c||x.d]); const c = document.getElementById("simsB"); if(c) c.innerHTML = simsB(); }).catch(()=>{});
function simuladoresHTML(){
  const S = "https://simuladores.skynetgenesis.com/";
  return `<section id="simuladores"><div class="wrap"><div class="sec-head"><div class="eyebrow">Simuladores</div><h2>Aprender haciendo, en 3D</h2><p>Para estudiantes, docentes e iglesias. Se usan en el computador y en el celular. Los de Biblia, medicina, veterinaria y contabilidad tienen demostración gratis.</p></div>
  <div class="sims" id="simsB">${simsB()}</div>
  <div class="sims-otros"><div><h3>Medicina y veterinaria</h3><a href="#app-anatomia-veterinaria">Anatomía Veterinaria 3D</a><a href="#app-osteologia-bovina">Osteología Bovina 3D</a><a href="https://www.poliandes.com/anatomia/">Anatomía 3D humana</a></div><div><h3>Administración y contabilidad</h3><a href="https://www.poliandes.com/empresa-virtual/">Empresa Virtual</a><a href="https://www.poliandes.com/planta-produccion/">Planta de Producción</a></div><div><h3>Maquinaria pesada</h3><a href="${S}#maquinaria">Montacargas, excavadora, grúa y ocho más</a><a href="${S}">Ver todos los simuladores</a></div></div>
  </div></section>`;
}
