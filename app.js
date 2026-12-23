/* Hair Factory PWA · datos editables en un único objeto */
const business = {
  name: "HAIR FACTORY",
  category: "PELUQUERÍA",
  phone: "674 96 09 50",
  whatsapp: "34674960950",
  maps: "https://www.google.com/maps/search/?api=1&query=Calle+Brasil+4%2C+El+Tablero%2C+San+Bartolom%C3%A9+de+Tirajana%2C+Las+Palmas",
  googleReview: "",
  booking: "https://wa.me/34674960950?text=Hola%2C%20quiero%20reservar%20una%20cita%20en%20Hair%20Factory.",
  instagram: "",
  address: "Calle Brasil, 4 · El Tablero · San Bartolomé de Tirajana",
  hours: "Consulta disponibilidad por WhatsApp",
  services: [
    {name:"Corte", description:"Corte adaptado a tu estilo y tipo de cabello.", price:"14 €"},
    {name:"Barba", description:"Perfilado y acabado de barba.", price:"8 €"},
    {name:"Corte + barba", description:"Servicio combinado para un acabado completo.", price:"20 €"},
    {name:"Servicio personalizado", description:"Consulta disponibilidad y necesidades concretas.", price:"Consultar"}
  ]
};

// Imágenes generadas como referencias visuales de estilo. No representan trabajos reales de Hair Factory.
const styles = [
  {id:"fade-clasico", category:"corte", title:"Fade clásico", description:"Degradado limpio y progresivo, con volumen arriba para un acabado actual y elegante.", tags:["Degradado","Limpio","Versátil"], image:"./assets/styles/fade-clasico.jpg"},
  {id:"french-crop", category:"corte", title:"French Crop", description:"Parte superior corta y texturizada con laterales definidos. Una opción moderna y fácil de llevar.", tags:["Textura","Moderno","Práctico"], image:"./assets/styles/french-crop.jpg"},
  {id:"curly-fade", category:"corte", title:"Curly Fade", description:"Degradado combinado con cabello rizado para conservar textura y personalidad.", tags:["Rizado","Textura","Actual"], image:"./assets/styles/curly-fade.jpg"},
  {id:"raya-lateral", category:"corte", title:"Raya lateral", description:"Línea lateral marcada, volumen controlado y acabado profesional.", tags:["Clásico","Elegante","Definido"], image:"./assets/styles/raya-lateral.jpg"},
  {id:"texturizado", category:"corte", title:"Texturizado", description:"Volumen y movimiento en la parte superior con laterales más limpios.", tags:["Volumen","Movimiento","Actual"], image:"./assets/styles/texturizado.jpg"},
  {id:"buzz-cut", category:"corte", title:"Buzz Cut", description:"Corte muy corto y uniforme, práctico y definido.", tags:["Muy corto","Práctico","Bajo mantenimiento"], image:"./assets/styles/buzz-cut.jpg"},
  {id:"media-melena", category:"corte", title:"Media melena", description:"Longitud media con caída natural y movimiento, pensada para un estilo relajado.", tags:["Media","Natural","Movimiento"], image:"./assets/styles/media-melena.jpg"},
  {id:"undercut", category:"corte", title:"Undercut", description:"Laterales muy definidos y parte superior más larga para un contraste marcado.", tags:["Contraste","Atrevido","Moderno"], image:"./assets/styles/undercut.jpg"},
  {id:"mullet", category:"corte", title:"Mullet", description:"Un corte con personalidad que combina laterales cortos y longitud posterior.", tags:["Personalidad","Tendencia","Atrevido"], image:"./assets/styles/mullet.jpg"},
  {id:"corte-infantil", category:"corte", title:"Corte infantil", description:"Referencia de estilo para niños: limpio, cómodo y fácil de mantener.", tags:["Niños","Cómodo","Práctico"], image:"./assets/styles/corte-infantil.jpg"},
  {id:"barba-corta", category:"barba", title:"Barba corta", description:"Barba corta con definición de contornos para una imagen cuidada y natural.", tags:["Corta","Natural","Definida"], image:"./assets/styles/barba-corta.jpg"},
  {id:"barba-3-dias", category:"barba", title:"Barba de 3 días", description:"Longitud muy corta con aspecto natural y mantenimiento sencillo.", tags:["Natural","Fácil","Sencilla"], image:"./assets/styles/barba-3-dias.jpg"},
  {id:"barba-media", category:"barba", title:"Barba media", description:"Longitud intermedia para trabajar forma, densidad y conexión con el corte.", tags:["Equilibrada","Versátil","Definida"], image:"./assets/styles/barba-media.jpg"},
  {id:"barba-larga", category:"barba", title:"Barba larga", description:"Mayor longitud y presencia, manteniendo forma y contornos.", tags:["Carácter","Presencia","Larga"], image:"./assets/styles/barba-larga.jpg"},
  {id:"barba-definida", category:"barba", title:"Barba definida", description:"Contornos precisos y una línea de mejillas y cuello trabajada.", tags:["Precisa","Líneas","Pulida"], image:"./assets/styles/barba-definida.jpg"},
  {id:"barba-degradada", category:"barba", title:"Barba degradada", description:"Transición progresiva entre patillas, mejillas y barba para integrarla con el corte.", tags:["Degradada","Integrada","Moderna"], image:"./assets/styles/barba-degradada.jpg"},
  {id:"bigote-perilla", category:"barba", title:"Bigote y perilla", description:"Estilo más ligero que concentra el protagonismo en bigote y zona de la perilla.", tags:["Ligera","Diferente","Personalidad"], image:"./assets/styles/bigote-perilla.jpg"},
  {id:"bigote", category:"barba", title:"Bigote", description:"Bigote como elemento principal, con un acabado clásico y cuidado.", tags:["Clásico","Cuidado","Personalidad"], image:"./assets/styles/bigote.jpg"}
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function setLink(selector,value,fallback="#"){const el=$(selector);if(!el)return;el.href=value||fallback;el.classList.toggle("is-disabled",!value);el.setAttribute("aria-disabled",value?"false":"true");if(!value)el.addEventListener("click",e=>{e.preventDefault();showToast("Este enlace se activará al completar los datos.");},{once:true});}
function cleanPhone(v){return(v||"").replace(/[^\d+]/g,"");}
function renderBusiness(){document.title=`${business.name} · ${business.category}`;$("#addressText").textContent=business.address;$("#hoursText").textContent=business.hours;setLink("#mapsLink",business.maps);setLink("#openMaps",business.maps);setLink("#reviewLink",business.googleReview);setLink("#drawerReview",business.googleReview);setLink("#phoneLink",business.phone?`tel:${cleanPhone(business.phone)}`:"");const wa=business.whatsapp?`https://wa.me/${cleanPhone(business.whatsapp).replace(/^\+/,'')}?text=${encodeURIComponent(`Hola, quiero información sobre ${business.name}.`)}`:"";setLink("#whatsappLink",wa);setLink("#topWhatsApp",wa);setLink("#instagramLink",business.instagram);setLink("#bookingLink",business.booking);setLink("#heroBooking",business.booking||"#cita");$("#serviceList").innerHTML=business.services.map((s,i)=>`<article class="service"><span class="service-number">${String(i+1).padStart(2,"0")}</span><div><strong>${escapeHtml(s.name)}</strong><p>${escapeHtml(s.description)}</p></div><span class="service-price">${escapeHtml(s.price||"")}</span></article>`).join("");}
function escapeHtml(s){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
function renderStyles(filter="corte"){const list=filter==="all"?styles:styles.filter(s=>s.category===filter);$("#styleGrid").innerHTML=list.map(s=>`<article class="style-card" data-id="${s.id}"><img class="style-image" loading="lazy" src="${s.image}" alt="Referencia visual de ${escapeHtml(s.title)}"><div class="style-body"><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.description)}</p><div class="tags">${s.tags.slice(0,2).map(t=>`<span>${escapeHtml(t)}</span>`).join("")}</div></div></article>`).join("");$$('.style-card').forEach(c=>c.addEventListener('click',()=>openStyle(c.dataset.id)));}
function openStyle(id){const s=styles.find(x=>x.id===id);if(!s)return;$("#dialogImage").src=s.image;$("#dialogImage").alt=`Referencia visual de ${s.title}`;$("#dialogCategory").textContent=s.category==="barba"?"BARBA":"CORTES";$("#dialogTitle").textContent=s.title;$("#dialogDescription").textContent=s.description;$("#dialogTags").innerHTML=s.tags.map(t=>`<span>${escapeHtml(t)}</span>`).join("");$("#dialogDownload").href=s.image;$("#dialogDownload").download=`hair-factory-${s.id}.jpg`;$("#dialogBook").href=business.booking||"#cita";$("#styleDialog").showModal();}
$$('.tab').forEach(tab=>tab.addEventListener('click',()=>{$$('.tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');renderStyles(tab.dataset.filter);}));
$(".text-button")?.addEventListener("click",()=>renderStyles("all"));$("#closeDialog").addEventListener("click",()=>$("#styleDialog").close());$("#finderButton").addEventListener("click",()=>$("#finderDialog").showModal());$("#closeFinder").addEventListener("click",()=>$("#finderDialog").close());
$("#finderResult").addEventListener("click",()=>{const length=$("#finderLength").value,maintenance=$("#finderMaintenance").value,beard=$("#finderBeard").value;let result=length==="corto"?(maintenance==="bajo"?styles.find(s=>s.id==="buzz-cut"):styles.find(s=>s.id==="fade-clasico")):length==="medio"?styles.find(s=>s.id==="texturizado"):styles.find(s=>s.id==="media-melena");if(beard==="si")result=styles.find(s=>s.id==="barba-corta")||result;$("#finderOutput").style.display="block";$("#finderOutput").innerHTML=`<strong>Propuesta: ${escapeHtml(result.title)}</strong><p>${escapeHtml(result.description)}</p><button class="outline-button small" id="finderOpen">VER ESTILO</button>`;$("#finderOpen").onclick=()=>{$("#finderDialog").close();openStyle(result.id);};});
$("#menuButton").addEventListener("click",()=>{$("#drawer").showModal();$("#drawer").setAttribute("aria-hidden","false")});$("#closeDrawer").addEventListener("click",()=>{$("#drawer").close();$("#drawer").setAttribute("aria-hidden","true")});$("#drawer").addEventListener("close",()=>$("#drawer").setAttribute("aria-hidden","true"));$$('#drawer a').forEach(a=>a.addEventListener('click',()=>{$("#drawer").close();$("#drawer").setAttribute("aria-hidden","true");}));
$("#shareButton").addEventListener("click",async e=>{e.preventDefault();try{await navigator.share({title:document.title,text:`${business.name} · ${business.category}`,url:location.href});}catch{try{await navigator.clipboard.writeText(location.href);showToast("Enlace copiado");}catch{showToast("Comparte desde el menú del navegador");}}});function showToast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;});$("#installButton").addEventListener("click",async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;}else showToast("La instalación está disponible desde el menú del navegador");});
renderBusiness();renderStyles();if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
