const projects = [
 {name:"REC 517",category:"business live",type:"Client website",desc:"A public website for a multi-sport recreation and training organization, with program discovery, facility information and a photo gallery.",image:"work-rec-517.jpg",site:"https://junearness.github.io/rec-517/",repo:"https://github.com/JuneArness/rec-517"},
 {name:"June Arness Official",category:"creative live",type:"Artist platform",desc:"An artist website with music releases, video, gallery, community, submissions and press-kit experiences.",image:"work-june-arness.jpg",site:"https://junearness.github.io/June-Arness-The-Artist/",repo:"https://github.com/JuneArness/June-Arness-The-Artist"},
 {name:"Mel’s Dress Up Studio",category:"apps live",type:"Interactive web application",desc:"A browser-based dress-up experience with character customization, a gallery, a virtual shop and interactive scenes.",image:"work-mel-dress-up.jpg",site:"https://junearness.github.io/mel-dress-up/",repo:"https://github.com/JuneArness/mel-dress-up"},
 {name:"Charlie’s Chairs",category:"business live",type:"Client website",desc:"A digital business presence for an upholstery and restoration business, including services, gallery and contact experiences.",image:"work-charlies-chairs.jpg",site:"https://junearness.github.io/Charlie-S-Chairs/",repo:"https://github.com/JuneArness/Charlie-S-Chairs"},
 {name:"SAP Development Solutions",category:"business live",type:"Company website",desc:"The official company website for web development, software solutions, business technology and creative services.",image:"logo-full.jpg",site:"https://junearness.github.io/sap-development-solutions/",repo:"https://github.com/JuneArness/sap-development-solutions"},
 {name:"Pangea Shores",category:"business",type:"Consulting website",desc:"A business consulting website with company information, services, insights and contact pages.",image:"work-pangea-shores.jpg",repo:"https://github.com/JuneArness/Pangea-Shores"},
 {name:"PSP Entertainment",category:"creative",type:"Record label platform",desc:"A digital home for an independent record label, including artist pages, music, news, press and booking information.",image:"work-psp-entertainment.jpg",repo:"https://github.com/JuneArness/PSP-Entertainment"},
 {name:"G Rap Community Hub",category:"creative",type:"Podcast and community website",desc:"A community hub for a podcast, with episodes, upcoming events, community and social sections.",image:"work-grap-hub.jpg",repo:"https://github.com/JuneArness/Grap-Community-Hub"},
 {name:"Iron God Fitness & Nutrition",category:"apps",type:"Website and client portal",desc:"A fitness project concept combining program information, a client portal and coach dashboard.",image:"work-iron-god.jpg",repo:"https://github.com/JuneArness/iron-god-fitness"},
 {name:"A MAE Zing Deals",category:"apps business",type:"Online store",desc:"An online household-essentials store concept with product discovery, order requests and an owner dashboard.",image:"work-a-mae-zing.jpg",repo:"https://github.com/JuneArness/A-MAE-ZING-Deals"},
 {name:"#ChooseHappiness",category:"apps business",type:"Wellness education platform",desc:"A wellness education and peer-support project with learning resources, journaling and community features.",image:"work-choosehappiness.jpg",repo:"https://github.com/JuneArness/ChooseHappiness"},
 {name:"Hood 2 Hood Rydas",category:"business creative",type:"Community car-club website",desc:"A community-oriented car club project with events, galleries and ways to support local drives.",image:"work-hood-2-hood.jpg",repo:"https://github.com/JuneArness/hood-2-hood"}
];
const imageBase="https://raw.githubusercontent.com/JuneArness/sap-development-solutions-portfolio/main/";
const grid=document.querySelector("#project-grid");
function render(filter="all"){
 const items=projects.filter(p=>filter==="all" || p.category.split(" ").includes(filter));
 grid.innerHTML=items.map(p=>`<article class="project-card">
   <div class="project-image"><img src="${imageBase+p.image}" alt="${p.name} project preview" loading="lazy"></div>
   <div class="project-content">
     <div class="project-meta"><span>${p.type}</span>${p.site?'<span>Live site</span>':'<span>Repository</span>'}</div>
     <h3>${p.name}</h3><p>${p.desc}</p>
     <div class="project-links">${p.site?`<a href="${p.site}" target="_blank" rel="noopener">Visit live site ↗</a>`:""}<a class="repo" href="${p.repo}" target="_blank" rel="noopener">View GitHub repository ↗</a></div>
   </div></article>`).join("");
}
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
 document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===button));
 render(button.dataset.filter);
}));
const toggle=document.querySelector(".menu-toggle"), nav=document.querySelector("#nav-links");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.querySelector("#year").textContent=new Date().getFullYear();
render();
