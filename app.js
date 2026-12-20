/* ============================================================
   WEBCRAFT DIGITAL SOLUTION — EDIT ME
   Alex: fill phone / whatsapp / email / address / hours when
   ready (empty rows stay hidden). Confirm prices before launch.
   ============================================================ */
const CONFIG = {
  phone: "",        // e.g. "+880 1XXX-XXXXXX"
  whatsapp: "",     // e.g. "8801XXXXXXXXX" (digits only)
  email: "",        // e.g. "hello@yourdomain.com"
  address: "",      // e.g. "Dhaka, Bangladesh"
  hours: "",        // e.g. "Sat–Thu, 10am–8pm"
  messenger: "https://m.me/webcraftdigitalsolution",
  facebook: "https://www.facebook.com/webcraftdigitalsolution",
  instagram: "https://www.instagram.com/web_craft_digital_solution",
  prices: { basic: 25000, standard: 35000, premium: 50000 } // BDT, "starting from" — CONFIRM
};

const LOGO_SVG = `<svg viewBox="0 0 64 64" role="img" aria-label="Webcraft logo"><defs><linearGradient id="wg${Math.random().toString(36).slice(2,7)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs><path d="M8 20 L19 48 L27 30" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 30 L35 48 L47 18" fill="none" stroke="#22d3ee" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 24 Q30 2 55 17" fill="none" stroke="#22d3ee" stroke-width="3" stroke-linecap="round"/><rect x="49" y="6" width="5" height="5" fill="#22d3ee"/><rect x="55" y="12" width="4" height="4" fill="#38bdf8"/><rect x="53" y="20" width="3" height="3" fill="#2563eb"/></svg>`;
document.querySelectorAll("[data-logo]").forEach(el => el.innerHTML = LOGO_SVG);
document.getElementById("year").textContent = new Date().getFullYear();
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- DATA ---------- */
const ICONS = {
  web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8M12 18v3"/></svg>',
  wordpress:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M5 8l2.5 8L10 9l2.5 7L15 9l2.5 7L20 8"/></svg>',
  ecommerce:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 6h16l-1.5 9h-13z"/><path d="M4 6L3 3H1"/><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/></svg>',
  seo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M7.5 12.5l2-2 1.8 1.8 2.7-3"/></svg>',
  fullstack:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M8 6l-5 6 5 6M16 6l5 6-5 6M13.5 4l-3 16"/></svg>',
  marketing:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 11v3l4 1 2 5h2l-1.8-5.2L20 19V5L7 10H3z"/><path d="M20 9a4 4 0 010 6"/></svg>'
};
const SERVICES = [
 {id:"web",name:"Web Development",icon:"web",short:"Fast, modern business websites designed to turn visitors into enquiries.",desc:"A website is your hardest-working salesperson. We design and build fast, mobile-first business websites with clear structure, strong calls to action and content arranged around what your customers actually look for.",deliverables:["Custom homepage + inner pages","Mobile-first responsive design","Contact & enquiry forms","Google Maps & social links","Basic on-page SEO setup","Speed & security hardening","Handover training session"],process:["We learn your business and goals","You approve the design direction","We build and test on real devices","Launch + training + support"]},
 {id:"wordpress",name:"WordPress Development",icon:"wordpress",short:"Easy-to-manage WordPress sites you can update yourself, without code.",desc:"WordPress powers a huge share of the web for a reason: it is flexible and easy to manage. We build clean, fast WordPress websites with a setup you can update confidently — no page-builder bloat, no mystery plugins.",deliverables:["Custom WordPress theme setup","Easy page & blog editing","Essential plugins configured","Security & backup setup","Speed optimisation","Admin training included"],process:["Plan pages and content together","Design approved by you first","Build, configure and test","Launch + admin training"]},
 {id:"ecommerce",name:"eCommerce Development",icon:"ecommerce",short:"Online stores with product, cart and checkout flows that make buying easy.",desc:"Sell online with a store that loads fast and checks out smoothly. We build WooCommerce and custom stores with clear product pages, sensible categories and payment options your customers already trust.",deliverables:["Product catalogue & categories","Cart & checkout setup","bKash / Nagad / card payment guidance","Order & stock management","Delivery charge rules","Store management training"],process:["Map products and delivery rules","Approve store design","Build, load products, test orders","Launch + store training"]},
 {id:"seo",name:"SEO Optimization",icon:"seo",short:"Get found on Google with technical fixes, content structure and local SEO.",desc:"A beautiful website nobody finds is a missed opportunity. We fix the technical foundations, structure your pages around real search terms and set up local visibility so nearby customers find you first.",deliverables:["Technical SEO audit & fixes","Keyword & page structure plan","Titles, meta & headings done right","Google Business Profile guidance","Speed & mobile improvements","Monthly progress summary"],process:["Audit your current presence","Fix foundations first","Optimise key pages","Track, report and improve"]},
 {id:"fullstack",name:"Full-Stack / Custom Web Apps",icon:"fullstack",short:"Dashboards, portals and custom tools built around your exact workflow.",desc:"When off-the-shelf software does not fit, we build the tool your team actually needs — admin panels, booking systems, member portals and data-driven apps with secure logins and clean interfaces.",deliverables:["Custom UI for your workflow","Secure login & user roles","Database design & APIs","Admin dashboard","Testing before launch","Documentation & training"],process:["Define features and user roles","Prototype the key screens","Build in tested milestones","Launch, train and support"]},
 {id:"marketing",name:"Digital Marketing & Branding",icon:"marketing",short:"Social presence, content direction and a brand look customers remember.",desc:"Your website works harder when your social pages look consistent and professional. We help with page setup, visual identity direction and content planning that sends the right people to your site.",deliverables:["Facebook & Instagram page polish","Brand colours & visual direction","Content pillars & post planning","Profile, cover & bio optimisation","Campaign landing page advice"],process:["Review your current presence","Set the brand direction","Polish pages and profiles","Plan ongoing content"]}
];

const PROJECTS = [
 {name:"Webcraft Digital Solution Website",cat:"Corporate",tag:"Our own agency site",desc:"This very website — dark navy & cyan brand, service pages, portfolio, pricing and a quote flow that lands straight in Messenger.",url:"#top",label:"You are here",grad:"linear-gradient(135deg,#04102e,#2563eb)",domain:"webcraftdigitalsolution"},
 {name:"TaskFlow To-Do Manager",cat:"Web App",tag:"Live product",desc:"A clean task manager web app with a live public demo — built, tested and published end to end.",url:"https://sabbir-ahmed13.github.io/taskflow-todo-manager/",label:"Visit live site",grad:"linear-gradient(135deg,#0ea5e9,#2563eb)",domain:"sabbir-ahmed13.github.io/taskflow"},
 {name:"LI Forge — GTA RP Ads Generator",cat:"Web App",tag:"Private client project",desc:"A gated classified-ads generator with Google sign-in, admin approval, live data sync and exact-format ad output. Access is private by design.",url:"",label:"Private client project",grad:"linear-gradient(135deg,#1e1b4b,#7c3aed)",domain:"private client tool"},
 {name:"Fashion eCommerce Store",cat:"eCommerce",tag:"Demo concept",desc:"Demo concept: product grid, filters, cart and bKash-ready checkout for a clothing brand.",url:"",label:"Demo concept",grad:"linear-gradient(135deg,#be185d,#f97316)",domain:"demo concept — eCommerce"},
 {name:"Corporate Company Website",cat:"Corporate",tag:"Demo concept",desc:"Demo concept: services, team, case studies and enquiry flow for a B2B company.",url:"",label:"Demo concept",grad:"linear-gradient(135deg,#0f766e,#22d3ee)",domain:"demo concept — corporate"},
 {name:"Educational Institute Website",cat:"Education",tag:"Demo concept",desc:"Demo concept: courses, admissions, notices and results for a school or training centre.",url:"",label:"Demo concept",grad:"linear-gradient(135deg,#b45309,#facc15)",domain:"demo concept — education"},
 {name:"News Portal",cat:"News",tag:"Demo concept",desc:"Demo concept: fast category pages, breaking-news bar and ad-ready layout for a news site.",url:"",label:"Demo concept",grad:"linear-gradient(135deg,#991b1b,#ef4444)",domain:"demo concept — news"},
 {name:"Travel & Tours Website",cat:"Travel",tag:"Demo concept",desc:"Demo concept: tour packages, galleries and booking enquiries for a travel agency.",url:"",label:"Demo concept",grad:"linear-gradient(135deg,#0369a1,#2dd4bf)",domain:"demo concept — travel"},
 {name:"Personal Portfolio Website",cat:"Portfolio",tag:"Demo concept",desc:"Demo concept: bold personal brand site with work showcase and contact flow.",url:"",label:"Demo concept",grad:"linear-gradient(135deg,#334155,#0ea5e9)",domain:"demo concept — portfolio"},
 {name:"Restaurant & Cafe Website",cat:"Corporate",tag:"Demo concept",desc:"Demo concept: menu, gallery, table enquiry and Messenger ordering for a restaurant or cafe.",url:"",label:"Demo concept",grad:"linear-gradient(135deg,#9a3412,#f59e0b)",domain:"demo concept — restaurant"},
 {name:"Buying House & Garments Website",cat:"Corporate",tag:"Demo concept",desc:"Demo concept: factory profile, capabilities, compliance and buyer enquiry flow for a garments buying house.",url:"",label:"Demo concept",grad:"linear-gradient(135deg,#065f46,#34d399)",domain:"demo concept — buying house"},
 {name:"ERP / CRM / POS Dashboard",cat:"Web App",tag:"Demo concept",desc:"Demo concept: sales, stock and customer dashboard with roles and reports for a growing business.",url:"",label:"Demo concept",grad:"linear-gradient(135deg,#7c2d12,#fb923c)",domain:"demo concept — dashboard"}
];

const INDUSTRIES = [
 ["Corporate Websites","Company profiles, services and credibility that wins B2B enquiries.","linear-gradient(135deg,#04102e,#2563eb)"],
 ["E-commerce Stores","Products, cart, checkout and payments — ready to sell from day one.","linear-gradient(135deg,#be185d,#f97316)"],
 ["Custom Web Apps","Dashboards, portals and tools shaped around your workflow.","linear-gradient(135deg,#1e1b4b,#7c3aed)"],
 ["Educational Websites","Courses, admissions, notices and results, easy to update.","linear-gradient(135deg,#b45309,#facc15)"],
 ["News Portals","Fast, category-rich layouts built for daily publishing.","linear-gradient(135deg,#991b1b,#ef4444)"],
 ["Travel Websites","Packages, galleries and booking enquiries that convert.","linear-gradient(135deg,#0369a1,#2dd4bf)"],
 ["Buying House & Garments","Factory profiles, capabilities and buyer enquiry flows.","linear-gradient(135deg,#065f46,#34d399)"],
 ["Portfolio Websites","Personal brands and creatives, presented beautifully.","linear-gradient(135deg,#334155,#0ea5e9)"],
 ["ERP / CRM / POS","Business systems that keep sales, stock and customers in sync.","linear-gradient(135deg,#7c2d12,#fb923c)"]
];

const FEATURES = [
 ["💰","Fair Price","Clear quote up front. No hidden extras appearing halfway."],
 ["🔄","Seamless Updates","Progress updates you can actually follow, milestone by milestone."],
 ["⚡","Great Optimization","Speed and SEO basics handled properly from the start."],
 ["📈","Business Growth","Every page planned around enquiries, orders and repeat customers."],
 ["🚀","Fast Hosting Guidance","We help you pick hosting that is quick and fairly priced."],
 ["🧭","Latest Technology","Modern, maintained tools — nothing abandoned or bloated."],
 ["🛡️","Proper Security","SSL, updates, backups and sensible access control."],
 ["🎨","Ultimate Branding","Colours, type and layout that make your business memorable."],
 ["🛠️","Technical Support","A real person to message after launch, not a ticket void."],
 ["👥","Expert Team","Design, development and SEO planned together, not in silos."],
 ["✏️","Easy to Update","Training at handover so you can edit content yourself."],
 ["📱","Mobile Responsive","Looks and works beautifully on every phone, tablet and desktop."]
];

const PROCESS = [
 ["Free consultation & quote","Tell us your goal on Messenger. We reply with honest advice, a clear price and a realistic timeline — free, no obligation."],
 ["Design you approve first","We design the look and structure first. You review and approve before a single page is built."],
 ["Development & testing","We build, load your content and test on real phones and browsers. You get progress updates throughout."],
 ["Launch, training & support","Your site goes live, we train you to update it, and support continues after launch."]
];

const PLANS = [
 {key:"basic",name:"Basic",tag:"For new businesses getting online",features:["Up to 5 pages","Mobile-responsive design","Contact form + Messenger link","Basic on-page SEO","Social media links","1 revision round","Handover training"]},
 {key:"standard",name:"Standard",tag:"For growing businesses that need more",featured:true,features:["Up to 10 pages","Everything in Basic","Blog / news section","Google Maps + Business Profile setup","Speed optimisation","2 revision rounds","1 month launch support"]},
 {key:"premium",name:"Premium",tag:"For stores & custom requirements",features:["eCommerce or custom features","Everything in Standard","Payment setup guidance (bKash/Nagad/card)","Advanced SEO structure","Analytics setup","3 revision rounds","Priority support"]}
];

const RINGS = [
 [100,"Mobile-responsive","Every layout tested on real phone sizes before launch."],
 [100,"Design approved first","You sign off the look before development begins."],
 [90,"Speed-first builds","Lean code and optimised images as our build standard."],
 [100,"Training included","You leave handover knowing how to update your site."]
];

const COMMITMENTS = [
 ["Clear pricing, always","The quote you approve is the price you plan around. If scope changes, we discuss it before doing the work — never after."],
 ["You approve the design first","No building in the dark. You see and approve the direction, so the final site feels like yours from day one."],
 ["Plain-language updates","We explain progress without jargon. You always know what is done, what is next and what we need from you."],
 ["Training, not lock-in","At handover we show you how to update pages, products and posts yourself. Your website belongs to you."],
 ["Support after launch","Launch day is the start, not the end. Message us on Messenger and a real person from the team replies."]
];

const WHY = [
 ["Local understanding, global standards","We know how Bangladeshi customers browse, message and pay — and we build to international design and speed standards."],
 ["One partner for everything","Website, store, SEO and social presence planned together, so your whole online presence pulls in the same direction."],
 ["Honest timelines","A basic site targets 7 days once content is ready. Bigger builds get a written milestone plan before we start."],
 ["You own your website","Domain, hosting and content stay in your name. We document logins and hand everything over properly."]
];

const COMPARE = [
 ["Continuity","Your project does not pause because one person is busy or unreachable."],
 ["Full skill set","Design, development, SEO and content structure covered by one team."],
 ["Documented handover","Logins, files and decisions recorded — nothing lives only in someone's head."],
 ["Process & milestones","Clear steps, approvals and timelines instead of open-ended waiting."],
 ["Support after launch","Updates and fixes follow a process, with someone accountable."],
 ["Growth thinking","Pages planned for enquiries and sales, not just to look finished."]
];

const FAQS = [
 ["How much does a website cost?","It depends on pages and features. Our packages start from the prices shown in the Pricing section, and your free quote confirms the exact figure before you commit to anything."],
 ["How long will my website take?","A basic business site targets 7 days once your content (text, logo, photos) is ready. eCommerce and custom apps take longer — your quote includes a written timeline."],
 ["Which technologies do you use?","WordPress/WooCommerce for manageable business and store sites, and modern JavaScript (React, Node.js) for custom web apps. We recommend based on your needs, not our preference."],
 ["Can you help with domain and hosting?","Yes. We help you choose and set up a domain and hosting in your own name, connect SSL, and configure everything so the site is fast and secure."],
 ["Will my website be secure?","We set up SSL, keep software updated, use strong access control and configure backups. For stores we also follow payment-provider security guidance."],
 ["Do you provide support after launch?","Yes — message us on Messenger any time. Packages include launch support, and ongoing care plans can be arranged for updates and small changes."],
 ["Is the first consultation really free?","Yes. Tell us your goal, and we will suggest the right approach with a clear quote. There is no obligation to proceed."],
 ["Can you redesign my existing website?","Absolutely. We review what works, keep your valuable content and rankings in mind, and rebuild with a modern, faster, mobile-first design."],
 ["Can my store accept bKash or Nagad?","Yes — we guide you through setting up popular Bangladeshi payment options such as bKash and Nagad, plus card payments where available, and test the full checkout with you."],
 ["Will my site show up on Google?","Every site includes basic on-page SEO and Google setup. For competitive keywords we offer dedicated SEO optimisation with monthly progress summaries."],
 ["Can I update the website myself?","Yes. We build with easy editing in mind and include a handover training session so you can update text, photos, products and posts confidently."],
 ["What do you need from me to start?","Your business name, logo (if you have one), services/products, contact details and any photos. If you are missing pieces, we will guide you — many clients start with just an idea."],
 ["Do you write the website content for us?","We structure every page and guide you on what to write, and we can polish your draft text so it reads professionally. If you need full copywriting, tell us in the consultation and we will include it in the quote."],
 ["What if I want changes after launch?","Small text and photo updates you can do yourself after training. Bigger changes — new pages, features or a store — we quote clearly first, then build. Nothing is changed or charged without your approval."]
];

const TOOLS = ["WordPress","WooCommerce","React","Node.js","JavaScript","HTML5","CSS3","PHP","MySQL","SEO","Google","Meta","Vercel","GitHub","Figma","Canva"];
const TECH_ROWS = [
 ["HTML5","CSS3","JavaScript","React","Node.js","WordPress","WooCommerce","PHP","MySQL","REST APIs","GitHub","Vercel","Figma","Canva","SEO"],
 ["Google Analytics","Search Console","Google Business","Meta Business","Messenger","WhatsApp","bKash","Nagad","SSL Security","Cloud Hosting","CDN","Speed Tools","Schema","Sitemaps","Backups"],
 ["Responsive Design","UI / UX","Branding","Landing Pages","eCommerce","Dashboards","Admin Panels","Booking Systems","Portals","Blogs","News Portals","Travel Sites","Education Sites","Portfolios","Corporate Sites"]
];
const PLATFORMS = [
 [{n:"Facebook",u:CONFIG.facebook},{n:"Instagram",u:CONFIG.instagram},{n:"Messenger",u:CONFIG.messenger},{n:"YouTube"},{n:"TikTok"},{n:"Google"},{n:"Google Business"},{n:"Meta Business"},{n:"WhatsApp"},{n:"LinkedIn"},{n:"Pinterest"},{n:"X (Twitter)"},{n:"Telegram"},{n:"Threads"}],
 [{n:"WordPress"},{n:"WooCommerce"},{n:"GitHub"},{n:"Vercel"},{n:"Figma"},{n:"Canva"},{n:"Google Analytics"},{n:"Search Console"},{n:"bKash"},{n:"Nagad"},{n:"Cloud Hosting"},{n:"SSL Security"},{n:"React"},{n:"Node.js"}]
];
const STORIES = [
 ["Real project","TaskFlow To-Do Manager","A live, public web app — built, tested and published end to end.","linear-gradient(160deg,#0ea5e9,#1d4ed8)",340],
 ["Client tool","LI Forge Ads Generator","Gated access, admin approval and exact-format output for a working team.","linear-gradient(160deg,#4c1d95,#7c3aed)",280],
 ["Our site","Webcraft Website","The site you are on — brand, services, portfolio and quote flow in one.","linear-gradient(160deg,#04102e,#0891b2)",360],
 ["Demo concept","eCommerce Store","Product, cart and checkout flows designed to make buying easy.","linear-gradient(160deg,#be185d,#f97316)",290],
 ["Demo concept","Corporate Website","Credibility-first pages that turn B2B visitors into enquiries.","linear-gradient(160deg,#0f766e,#22d3ee)",330],
 ["Demo concept","News Portal","Fast categories and a breaking bar, ready for daily publishing.","linear-gradient(160deg,#991b1b,#ef4444)",275],
 ["Demo concept","Travel Website","Packages and galleries that sell the trip before the enquiry.","linear-gradient(160deg,#0369a1,#2dd4bf)",350],
 ["Demo concept","Education Website","Admissions, courses and notices parents can actually find.","linear-gradient(160deg,#b45309,#f59e0b)",300],
 ["Demo concept","Restaurant Website","Menus, galleries and Messenger ordering that fill tables.","linear-gradient(160deg,#9a3412,#f59e0b)",345],
 ["Demo concept","Portfolio Website","A personal brand presented with confidence and clarity.","linear-gradient(160deg,#334155,#0ea5e9)",285],
 ["Our process","Design Approved First","You see the look and approve it before we build a page.","linear-gradient(160deg,#065f46,#34d399)",335],
 ["Our process","Launch & Training","Go live knowing how to update your own website.","linear-gradient(160deg,#1e3a8a,#38bdf8)",295]
];

/* ---------- RENDER ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* tools marquee */
$("#toolsTrack").innerHTML = [...TOOLS, ...TOOLS].map(t => `<span class="tool-tile"><i>${t[0]}</i>${t}</span>`).join("");

/* services */
$("#servicesGrid").innerHTML = SERVICES.map((s, i) => `
 <button class="service-card reveal tilt" data-spotlight style="--d:${i*70}ms" data-service="${s.id}" aria-label="View ${esc(s.name)} details">
   <span class="svc-media"><img src="assets/img/svc-${s.id}.svg" alt="${esc(s.name)} preview" loading="lazy"><span class="svc-media-shade"></span><span class="svc-num"><b>0${i + 1}</b> / 06</span><span class="svc-icon">${ICONS[s.icon]}</span></span>
   <span class="svc-body"><h3>${esc(s.name)}</h3><p>${esc(s.short)}</p>
   <span class="svc-foot">MORE DETAILS <span class="svc-arrow">→</span></span></span>
 </button>`).join("");
$("#footerServices").innerHTML = SERVICES.map(s => `<li><a href="#services" data-service="${s.id}">${esc(s.name)}</a></li>`).join("");

function openService(id, push = true) {
  const s = SERVICES.find(x => x.id === id); if (!s) return;
  $("#serviceDetailBody").innerHTML = `
   <div class="detail-grid">
     <div><p class="eyebrow dark">SERVICE</p><h2>${esc(s.name)}</h2><div class="detail-img"><img src="assets/img/svc-${s.id}.svg" alt="${esc(s.name)} preview"></div><p>${esc(s.desc)}</p>
       <div class="btn-row"><button class="btn btn-grad" data-quote-service="${esc(s.name)}">REQUEST A QUOTE</button>
       <a class="btn btn-outline dark-o" href="${CONFIG.messenger}" target="_blank" rel="noopener">FREE CONSULTATION</a></div></div>
     <div>
       <div class="detail-card"><h3>What's included</h3><ul class="check-list">${s.deliverables.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>
       <div class="detail-card" style="margin-top:20px"><h3>How it works</h3><ol style="padding-left:1.2rem;display:grid;gap:.5rem;font-weight:600">${s.process.map(p => `<li>${esc(p)}</li>`).join("")}</ol></div>
     </div>
   </div>`;
  const sec = $("#serviceDetail"); sec.hidden = false;
  bindQuoteButtons(sec);
  sec.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  if (push) history.replaceState(null, "", "#service-" + id);
}
$("#serviceBack").addEventListener("click", () => {
  $("#serviceDetail").hidden = true;
  history.replaceState(null, "", "#services");
  $("#services").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
});
document.addEventListener("click", e => {
  const link = e.target.closest("[data-service]");
  if (link) { e.preventDefault(); closeMobile(); openService(link.dataset.service); }
});
if (location.hash.startsWith("#service-")) openService(location.hash.slice(9), false);

/* portfolio */
const CATS = ["All", ...new Set(PROJECTS.map(p => p.cat))];
let activeCat = "All", query = "", shown = 10;
$("#filterChips").innerHTML = CATS.map(c => `<button class="chip${c === "All" ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
function filteredProjects() {
  return PROJECTS.filter(p =>
    (activeCat === "All" || p.cat === activeCat) &&
    (p.name + " " + p.cat + " " + p.desc).toLowerCase().includes(query));
}
function renderPortfolio() {
  const list = filteredProjects();
  const visible = list.slice(0, shown);
  $("#portfolioGrid").innerHTML = visible.map((p, idx) => `
   <article class="pf-card tilt reveal in" data-spotlight data-lb="${idx}">
     <div class="browser-bar"><i></i><i></i><i></i><span>${esc(p.domain)}</span></div>
     <div class="pf-visual" style="background:${p.grad}">
       <img class="pf-img" src="assets/img/pf-${PROJECTS.indexOf(p) + 1}.svg" alt="${esc(p.name)} website preview" loading="lazy">
       <span class="pf-index" aria-hidden="true">${String(idx + 1).padStart(2, "0")}</span>
       ${p.url && p.url.startsWith("http") ? `<a class="pf-link pf-overlay-pill" href="${p.url}" target="_blank" rel="noopener">Visit live site ↗</a>`
         : p.url ? `<a class="pf-link pf-overlay-pill" href="${p.url}">View project ↗</a>`
         : `<button class="pf-link pf-overlay-pill" data-quote-service="${esc(p.cat)} Website — ${esc(p.name)}">View project ↗</button>`}
     </div>
     <div class="pf-body"><span class="pf-cat">${esc(p.cat)}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
     <span class="pf-note">${esc(p.label)}</span>
     </div>
   </article>`).join("");
  $("#portfolioEmpty").hidden = list.length > 0;
  $("#loadMoreBtn").style.display = shown >= list.length ? "none" : "";
  bindQuoteButtons($("#portfolioGrid"));
}
$("#filterChips").addEventListener("click", e => {
  const chip = e.target.closest("[data-cat]"); if (!chip) return;
  activeCat = chip.dataset.cat; shown = 10;
  $$("#filterChips .chip").forEach(c => c.classList.toggle("active", c === chip));
  renderPortfolio();
});
$("#portfolioSearch").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); shown = 10; renderPortfolio(); });
$("#loadMoreBtn").addEventListener("click", () => { shown += 10; renderPortfolio(); });
$("#viewFullPortfolio").addEventListener("click", () => {
  activeCat = "All"; query = ""; $("#portfolioSearch").value = ""; shown = PROJECTS.length;
  $$("#filterChips .chip").forEach(c => c.classList.toggle("active", c.dataset.cat === "All"));
  renderPortfolio();
  $("#portfolioGrid").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
});
renderPortfolio();

/* industries */
$("#industryGrid").innerHTML = INDUSTRIES.map((ind, i) => `
 <button class="industry-card reveal tilt" data-spotlight style="--d:${(i%3)*70}ms" data-quote-service="${esc(ind[0])}" aria-label="Get a quote for ${esc(ind[0])}">
   <span class="ind-head" style="background:${ind[2]}"><img src="assets/img/ind-${i + 1}.svg" alt="${esc(ind[0])} preview" loading="lazy"><span class="ind-head-label">${esc(ind[0])}</span></span>
   <span class="ind-body" style="display:block"><span class="ind-num">0${i + 1}</span><h3>${esc(ind[0])}</h3><p>${esc(ind[1])}</p><span class="ind-more">Get a quote <span class="ind-arrow">→</span></span></span>
 </button>`).join("");

/* tech wall */
$("#techRows").innerHTML = TECH_ROWS.map(row =>
 `<div class="tech-row"><div class="tech-track">${[...row, ...row].map(t => `<span class="tech-tile"><i>${t[0]}</i>${t}</span>`).join("")}</div></div>`).join("");

/* features / process / why / compare / commitments */
$("#featuresGrid").innerHTML = FEATURES.map(f =>
 `<div class="feature-card reveal tilt" data-spotlight><div class="f-icon">${f[0]}</div><h3>${esc(f[1])}</h3><p>${esc(f[2])}</p></div>`).join("");
const PROCESS_IMG = ["assets/img/about.svg","assets/img/svc-web.svg","assets/img/svc-fullstack.svg","assets/img/hero.svg"];
$("#processGrid").innerHTML = PROCESS.map((p, i) =>
 `<div class="process-card reveal tilt" data-spotlight><div class="process-img"><img src="${PROCESS_IMG[i]}" alt="${esc(p[0])}" loading="lazy"></div><div class="step-chip ${i % 2 ? "cyan" : "navy"}">0${i + 1}</div><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div>`).join("");
$("#whyGrid").innerHTML = WHY.map((w, i) =>
 `<div class="why-card reveal"><span class="big-num">0${i + 1}</span><div><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></div></div>`).join("");
$("#compareGrid").innerHTML = COMPARE.map((c, i) =>
 `<div class="compare-card reveal tilt" data-spotlight><span class="big-num">0${i + 1}</span><div><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></div></div>`).join("");
$("#commitmentGrid").innerHTML = COMMITMENTS.map(c =>
 `<article class="commit-card reveal"><div class="commit-mark">✓</div><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p><footer>— The Webcraft commitment</footer></article>`).join("");
$("#compareToggle").addEventListener("click", e => {
  const extra = $("#compareExtra"), open = extra.hidden;
  extra.hidden = !open;
  e.currentTarget.textContent = open ? "SHOW LESS" : "READ THE FULL COMPARISON";
  e.currentTarget.setAttribute("aria-expanded", open);
});

/* pricing */
const fmt = n => "৳" + n.toLocaleString("en-IN");
const PLAN_IMG = {basic:"assets/img/ind-1.svg", standard:"assets/img/ecommerce.svg", premium:"assets/img/pf-12.svg"};
$("#pricingGrid").innerHTML = PLANS.map(p => `
 <article class="price-card reveal tilt${p.featured ? " featured" : ""}">
   <div class="price-img"><img src="${PLAN_IMG[p.key]}" alt="${p.name} package preview" loading="lazy"></div>
   ${p.featured ? '<span class="pop-tag">★ MOST CHOSEN</span>' : ""}
   <h3>${p.name}</h3><p class="${p.featured ? "" : "sec-sub"}" style="font-size:.9rem">${esc(p.tag)}</p>
   <p class="price-from">Starting from</p>
   <p class="price-amt">${fmt(CONFIG.prices[p.key])} <small>BDT</small></p>
   <ul>${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
   <button class="btn ${p.featured ? "btn-grad" : "btn-navy"} btn-block" data-quote-service="${p.name} Package (${fmt(CONFIG.prices[p.key])} starting)">CHOOSE ${p.name.toUpperCase()}</button>
 </article>`).join("");

/* rings */
const CIRC = 2 * Math.PI * 52;
$("#ringsGrid").innerHTML = `<svg width="0" height="0"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs></svg>` +
 RINGS.map(r => `
 <div class="ring-card reveal">
   <div class="ring"><svg width="118" height="118" viewBox="0 0 118 118">
     <circle class="track" cx="59" cy="59" r="52" fill="none" stroke-width="9"/>
     <circle class="bar" cx="59" cy="59" r="52" fill="none" stroke-width="9" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC}" data-pct="${r[0]}"/>
   </svg><b><span class="counter" data-target="${r[0]}">0</span>%</b></div>
   <h3>${esc(r[1])}</h3><p>${esc(r[2])}</p>
 </div>`).join("");

/* faq */
$("#faqList").innerHTML = FAQS.map((f, i) => `
 <div class="faq-item${i === 0 ? " open" : ""}">
   <button class="faq-q" aria-expanded="${i === 0}">${esc(f[0])}<span class="faq-icon">+</span></button>
   <div class="faq-a"><p>${esc(f[1])}</p></div>
 </div>`).join("");
function sizeFaq(item) {
  const a = item.querySelector(".faq-a");
  a.style.maxHeight = item.classList.contains("open") ? a.scrollHeight + "px" : "0px";
  item.querySelector(".faq-q").setAttribute("aria-expanded", item.classList.contains("open"));
}
$$(".faq-item").forEach(item => {
  sizeFaq(item);
  item.querySelector(".faq-q").addEventListener("click", () => { item.classList.toggle("open"); sizeFaq(item); });
});

/* stories + platforms */
const STORY_IMG = ["pf-2","pf-3","pf-1","pf-4","pf-5","pf-7","pf-8","pf-6","pf-10","pf-9","svc-web","hero"];
$("#storiesTrack").innerHTML = [...STORIES, ...STORIES].map((s, i) =>
 `<article class="story-tile" tabindex="0" role="button" aria-label="Preview story" style="background:${s[3]};height:${s[4]}px"><img src="assets/img/${STORY_IMG[i % STORIES.length]}.svg" alt="${esc(s[1])}" loading="lazy"><span class="story-shade"></span><span class="story-copy"><small>${esc(s[0])}</small><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p></span></article>`).join("");
$("#platformRows").innerHTML = PLATFORMS.map(row =>
 `<div class="platform-row"><div class="platform-track">${[...row, ...row].map(p =>
   p.u ? `<a class="platform-tile" href="${p.u}" target="_blank" rel="noopener"><i>${p.n[0]}</i>${p.n}</a>` : `<span class="platform-tile"><i>${p.n[0]}</i>${p.n}</span>`).join("")}</div></div>`).join("");

/* CONFIG-driven contact rows (hidden while empty) */
(function renderConfig() {
  const rows = [];
  if (CONFIG.phone) rows.push(`<span>📞 <a href="tel:${CONFIG.phone.replace(/\s/g, "")}">${esc(CONFIG.phone)}</a></span>`);
  if (CONFIG.whatsapp) rows.push(`<span>💬 <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></span>`);
  if (CONFIG.email) rows.push(`<span>✉️ <a href="mailto:${CONFIG.email}">${esc(CONFIG.email)}</a></span>`);
  if (CONFIG.address) rows.push(`<span>📍 ${esc(CONFIG.address)}</span>`);
  if (CONFIG.hours) rows.push(`<span>🕐 ${esc(CONFIG.hours)}</span>`);
  $("#contactConfig").innerHTML = rows.join("");
  $("#footerConfig").innerHTML = rows.length ? `<ul style="margin-top:14px">${rows.map(r => `<li>${r}</li>`).join("")}</ul>` : "";
})();

/* company profile download (real file via Blob) */
$("#downloadProfile").addEventListener("click", () => {
  const lines = [
    "WEBCRAFT DIGITAL SOLUTION — Company Profile",
    "Your Digital Growth Partner.",
    "We build websites and digital experiences that help businesses grow.",
    "",
    "SERVICES",
    ...SERVICES.map(s => `- ${s.name}: ${s.short}`),
    "",
    "WHAT WE BUILD",
    ...INDUSTRIES.map(i => `- ${i[0]}`),
    "",
    "PACKAGES (starting from, BDT — final quote confirmed free)",
    ...PLANS.map(p => `- ${p.name}: ${fmt(CONFIG.prices[p.key])}`),
    "",
    "HOW WE WORK",
    ...PROCESS.map((p, i) => `${i + 1}. ${p[0]} — ${p[1]}`),
    "",
    "CONTACT",
    `Facebook: ${CONFIG.facebook}`,
    `Instagram: ${CONFIG.instagram}`,
    `Messenger: ${CONFIG.messenger}`,
    ...(CONFIG.phone ? [`Phone: ${CONFIG.phone}`] : []),
    ...(CONFIG.email ? [`Email: ${CONFIG.email}`] : []),
    ...(CONFIG.address ? [`Address: ${CONFIG.address}`] : []),
    "",
    `© ${new Date().getFullYear()} Webcraft Digital Solution`
  ].join("\n");
  const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "webcraft-digital-solution-company-profile.txt";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});

/* ---------- QUOTE MODAL ---------- */
const quoteModal = $("#quoteModal"), quoteForm = $("#quoteForm");
const serviceOptions = [...SERVICES.map(s => s.name), ...INDUSTRIES.map(i => i[0]),
  ...PLANS.map(p => `${p.name} Package`), "Something else / Not sure yet"];
$("#quoteService").innerHTML = serviceOptions.map(o => `<option>${esc(o)}</option>`).join("");
let lastFocus = null;
function openQuote(prefill) {
  lastFocus = document.activeElement;
  if (prefill) {
    const sel = $("#quoteService");
    if (![...sel.options].some(o => o.value === prefill)) sel.add(new Option(prefill, prefill));
    sel.value = prefill;
  }
  $("#quoteSuccess").hidden = true;
  quoteModal.hidden = false;
  document.body.style.overflow = "hidden";
  quoteForm.elements.name.focus();
}
function closeQuote() {
  quoteModal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
function bindQuoteButtons(root = document) {
  root.querySelectorAll("[data-open-quote]").forEach(b => { if (!b._bound) { b._bound = 1; b.addEventListener("click", () => { closeMobile(); closeStory(); openQuote(); }); } });
  root.querySelectorAll("[data-quote-service]").forEach(b => { if (!b._bound) { b._bound = 1; b.addEventListener("click", () => openQuote(b.dataset.quoteService)); } });
}
bindQuoteButtons();
$$("[data-close-quote]").forEach(b => b.addEventListener("click", closeQuote));
quoteModal.addEventListener("click", e => { if (e.target === quoteModal) closeQuote(); });

quoteForm.addEventListener("submit", async e => {
  e.preventDefault();
  const f = quoteForm.elements;
  const errors = {};
  if (!f.name.value.trim()) errors.name = "Please enter your name.";
  if (!/^[+\d][\d\s-]{6,}$/.test(f.phone.value.trim())) errors.phone = "Please enter a valid phone / WhatsApp number.";
  if (f.email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())) errors.email = "That email does not look right.";
  ["name", "phone", "email"].forEach(k => {
    f[k].classList.toggle("invalid", !!errors[k]);
    quoteForm.querySelector(`[data-err="${k}"]`).textContent = errors[k] || "";
  });
  if (Object.keys(errors).length) { f[Object.keys(errors)[0]].focus(); return; }
  const text = [
    "Assalamu alaikum Webcraft Digital Solution! I would like a quote.",
    `Name: ${f.name.value.trim()}`,
    `Phone/WhatsApp: ${f.phone.value.trim()}`,
    ...(f.email.value.trim() ? [`Email: ${f.email.value.trim()}`] : []),
    `Service: ${f.service.value}`,
    ...(f.message.value.trim() ? [`Project details: ${f.message.value.trim()}`] : [])
  ].join("\n");
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch {}
    ta.remove();
  }
  $("#quoteSuccess").hidden = false;
  window.open(CONFIG.messenger, "_blank", "noopener");
});

/* ---------- STORY MODAL ---------- */
const storyModal = $("#storyModal");
function openStory() { storyModal.hidden = false; document.body.style.overflow = "hidden"; }
function closeStory() { if (!storyModal.hidden) { storyModal.hidden = true; document.body.style.overflow = ""; } }
$("#storyBtn").addEventListener("click", openStory);
$$("[data-story]").forEach(b => b.addEventListener("click", openStory));
$$("[data-close-story]").forEach(b => b.addEventListener("click", closeStory));
storyModal.addEventListener("click", e => { if (e.target === storyModal) closeStory(); });
bindQuoteButtons(storyModal);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeQuote(); closeStory(); closeMobile(); }
  if (e.key === "Tab" && !quoteModal.hidden) {
    const els = [...quoteModal.querySelectorAll("button,input,select,textarea,a[href]")].filter(el => !el.disabled && el.offsetParent !== null);
    if (!els.length) return;
    const first = els[0], last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------- NAV / MOBILE ---------- */
$$(".drop-btn").forEach(btn => btn.addEventListener("click", () => {
  const item = btn.parentElement, was = item.classList.contains("open");
  $$(".nav-item").forEach(i => { i.classList.remove("open"); i.querySelector(".drop-btn")?.setAttribute("aria-expanded", "false"); });
  if (!was) { item.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
}));
document.addEventListener("click", e => {
  if (!e.target.closest(".nav-item")) $$(".nav-item").forEach(i => i.classList.remove("open"));
});
const mobileMenu = $("#mobileMenu"), overlay = $("#mobileOverlay");
function closeMobile() {
  mobileMenu.classList.remove("show"); overlay.classList.remove("show");
  $("#hamburger").setAttribute("aria-expanded", "false");
  if (quoteModal.hidden && storyModal.hidden) document.body.style.overflow = "";
}
$("#hamburger").addEventListener("click", () => {
  mobileMenu.classList.add("show"); overlay.classList.add("show");
  $("#hamburger").setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
});
$("#mmClose").addEventListener("click", closeMobile);
overlay.addEventListener("click", closeMobile);
$$("#mobileMenu nav > a").forEach(a => a.addEventListener("click", closeMobile));
$$(".mm-acc").forEach(btn => btn.addEventListener("click", () => {
  const sub = btn.nextElementSibling, open = sub.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
  btn.querySelector("span").textContent = open ? "−" : "+";
}));

/* active nav on scroll */
const navMap = { top: 0, services: 1, portfolio: 2, about: 3, pricing: 4, insights: 5, contact: 6 };
const navLinks = $$(".main-nav > .nav-link, .main-nav .drop-btn");
const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting && navMap[en.target.id] !== undefined) {
      navLinks.forEach((l, i) => l.classList.toggle("active", i === navMap[en.target.id]));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
["top", "services", "portfolio", "about", "pricing", "insights", "contact"].forEach(id => {
  const el = document.getElementById(id); if (el) sectionObs.observe(el);
});

/* ---------- SCROLL FX ---------- */
const progress = $("#scrollProgress"), backTop = $("#backTop");
addEventListener("scroll", () => {
  const h = document.documentElement;
  const max = h.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  backTop.classList.toggle("show", scrollY > 600);
}, { passive: true });
backTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); } });
}, { threshold: 0.12 });
$$(".reveal").forEach(el => revealObs.observe(el));

function animateCounter(el) {
  const target = +el.dataset.target;
  if (reduced) { el.textContent = target; return; }
  const start = performance.now(), dur = 1500;
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    animateCounter(en.target);
    const ring = en.target.closest(".ring")?.querySelector(".bar");
    if (ring) ring.style.strokeDashoffset = CIRC * (1 - (+ring.dataset.pct) / 100);
    counterObs.unobserve(en.target);
  });
}, { threshold: 0.5 });
$$(".counter").forEach(el => counterObs.observe(el));

/* preloader (quick on repeat visit, like reference) */
const seenPre = (() => { try { const v = sessionStorage.getItem("wc_seen"); sessionStorage.setItem("wc_seen","1"); return !!v; } catch { return false; } })();
if (seenPre) $("#preloader").classList.add("quick");
addEventListener("load", () => setTimeout(() => $("#preloader").classList.add("done"), reduced || seenPre ? 50 : 700));
setTimeout(() => $("#preloader").classList.add("done"), 2500); // safety

/* ---------- HERO EFFECTS: crossfade slides + interactive mesh ---------- */
(function heroSlides() {
  const slides = $$(".hero-slide");
  if (slides.length < 2 || reduced) return;
  let current = 0;
  setInterval(() => {
    if (document.hidden) return;
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    const next = slides[current];
    next.classList.remove("active");
    void next.offsetWidth; // restart Ken Burns
    next.classList.add("active");
  }, 5000);
})();

(function heroMesh() {
  /* Reference hero effect, measured live on faraitltd.com 2026-12-20:
     static 30px dot grid, no lines at rest. Mouse-move / click / idle
     auto-pulse all trigger the SAME impulse: a dome that pops in at full
     size (<100ms), radius ~170px, dots pushed radially OUT leaving a
     ~60px hollow centre, max displacement ~50px, mesh lines + glowing
     enlarged nodes inside the disc only, then exponential decay
     (tau ~0.8s, settled by ~1.5-2.5s). No expanding ring, no stacking —
     each move/click resets the single impulse. Idle: random auto-pulse
     every ~1-3s. Colours mapped to Webcraft cyan/blue theme. */
  const canvas = document.getElementById("heroMesh");
  const hero = document.querySelector(".hero");
  if (!canvas || !hero) return;
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, cols = 0, rows = 0, points = [], raf = 0, running = false, visible = true;
  const R = 175;                 // impulse radius (px)
  let impulse = null;            // {x, y, start} dome
  const ripples = [];            // water ripples {x, y, start, strength}
  let lastWake = 0, wakeX = -9999, wakeY = -9999;
  let lastUser = 0;              // last pointer interaction time
  let nextAuto = performance.now() + 1400;

  function build() {
    const rect = hero.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let spacing = 30;
    while ((W / spacing) * (H / spacing) > 2600) spacing += 3;
    cols = Math.ceil(W / spacing) + 1;
    rows = Math.ceil(H / spacing) + 1;
    points = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        points.push({ x: c * spacing, y: r * spacing, sx: 0, sy: 0, sg: 0 });
    canvas.dataset.points = String(points.length);
    canvas.dataset.spacing = String(spacing);
  }

  function trigger(x, y, now) {
    impulse = { x, y, start: now };   // reset, never stack
    canvas.dataset.impulseClicks = String((+canvas.dataset.impulseClicks || 0) + 1);
  }

  function frame(now) {
    if (!running) return;
    // idle auto-pulse at a random hero point every ~1-3s
    if (now >= nextAuto && now - lastUser > 1800) {
      impulse = { x: W * (0.06 + Math.random() * 0.88), y: H * (0.1 + Math.random() * 0.8), start: now };
      canvas.dataset.autoPulses = String((+canvas.dataset.autoPulses || 0) + 1);
      nextAuto = now + 1200 + Math.random() * 1800;
    }
    for (let i = ripples.length - 1; i >= 0; i--)
      if (now - ripples[i].start > 3000) ripples.splice(i, 1);
    let amp = 0;
    if (impulse) {
      amp = Math.exp(-Math.max(0, now - impulse.start) / 800);
      if (amp < 0.015) { impulse = null; amp = 0; }
    }
    let settling = false;
    const pos = new Array(points.length);
    const glow = new Array(points.length);
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      let x = p.x, y = p.y, g = 0;
      if (impulse && amp > 0) {
        const dx = p.x - impulse.x, dy = p.y - impulse.y;
        const d = Math.hypot(dx, dy);
        if (d < R && d > 0.01) {
          const fall = Math.pow(1 - d / R, 2);
          const disp = 54 * fall * amp;      // pushed radially outward
          x += (dx / d) * disp;
          y += (dy / d) * disp;
          g = Math.min(1, fall * 1.9) * amp; // intensity for size/colour/lines
        }
      }
      // water motion: concentric waves roll outward, dots sway in/out
      // like a pond surface as each wavefront passes, then settle
      for (const rp of ripples) {
        const age = Math.max(0, (now - rp.start) / 1000);
        const dx = p.x - rp.x, dy = p.y - rp.y;
        const d = Math.hypot(dx, dy);
        if (d < 0.01) continue;
        const front = age * 360;                       // wavefront speed (gentle)
        const behind = front - d;                      // >0 inside the ripple
        if (behind < -60 || behind > 520) continue;
        const fadeIn = Math.sin(Math.min(1, age * 2.6) * Math.PI / 2); // smooth start, no pop
        const envelope = Math.exp(-age * 0.85) * rp.strength * fadeIn
          * Math.min(1, Math.max(0, (behind + 60) / 90))        // soft leading edge
          * Math.exp(-Math.max(0, behind - 60) / 300);          // trailing rings fade
        const wave = Math.sin(behind * 0.042) * 15 * envelope;  // ~150px wavelength, soft
        x += (dx / d) * wave;
        y += (dy / d) * wave * 0.72;
        g = Math.max(g, Math.abs(Math.sin(behind * 0.042)) * envelope * 0.9);
      }
      // buttery smoothing: dots glide toward the target, never snap
      p.sx += ((x - p.x) - p.sx) * 0.13;
      p.sy += ((y - p.y) - p.sy) * 0.13;
      p.sg += (Math.min(1, g) - p.sg) * 0.13;
      pos[i] = { x: p.x + p.sx, y: p.y + p.sy };
      glow[i] = p.sg;
      if (Math.abs(p.sx) > 0.4 || Math.abs(p.sy) > 0.4) settling = true;
    }
    ctx.clearRect(0, 0, W, H);
    // mesh lines ONLY inside the warped disc (none at rest)
    if ((impulse && amp > 0.02) || ripples.length || settling) {
      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c, a = pos[i];
          if (c + 1 < cols) {
            const g = Math.max(glow[i], glow[i + 1]);
            if (g > 0.03) {
              ctx.strokeStyle = `rgba(34,211,238,${g * 0.95})`;
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pos[i + 1].x, pos[i + 1].y); ctx.stroke();
            }
          }
          if (r + 1 < rows) {
            const g = Math.max(glow[i], glow[i + cols]);
            if (g > 0.03) {
              ctx.strokeStyle = `rgba(34,211,238,${g * 0.95})`;
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pos[i + cols].x, pos[i + cols].y); ctx.stroke();
            }
          }
        }
      }
    }
    for (let i = 0; i < points.length; i++) {
      const g = glow[i];
      if (g > 0.5) ctx.fillStyle = `rgba(224,242,254,${0.75 + g * 0.25})`;       // bright core nodes
      else if (g > 0.12) ctx.fillStyle = `rgba(56,189,248,${0.45 + g * 0.55})`;   // cyan mid
      else ctx.fillStyle = "rgba(148,163,184,0.42)";                               // resting slate dot
      ctx.beginPath();
      ctx.arc(pos[i].x, pos[i].y, 1.1 + g * 1.7, 0, Math.PI * 2);
      ctx.fill();
    }
    canvas.dataset.frame = String((+canvas.dataset.frame || 0) + 1);
    canvas.dataset.amp = amp.toFixed(3);
    canvas.dataset.ripples = String(ripples.length);
    raf = requestAnimationFrame(frame);
  }

  function start() { if (running || reduced) return; running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  build();
  if (reduced) {
    running = true; frame(performance.now()); stop();
  } else {
    start();
    const heroPoint = e => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      if (x < 0 || x > rect.width || y < -90 || y > rect.height) return null;
      return { x, y: Math.max(0, y) };
    };
    document.addEventListener("pointermove", e => {
      if (e.target.closest && e.target.closest("#sideTab")) return;
      const pt = heroPoint(e); if (!pt) return;
      lastUser = performance.now();
      trigger(pt.x, pt.y, lastUser);                    // dome tracks mouse
      // gentle water wake trailing the cursor
      if (lastUser - lastWake > 190 && Math.hypot(pt.x - wakeX, pt.y - wakeY) > 60) {
        ripples.push({ x: pt.x, y: pt.y, start: lastUser, strength: 0.3 });
        if (ripples.length > 14) ripples.shift();
        lastWake = lastUser; wakeX = pt.x; wakeY = pt.y;
      }
    }, { passive: true });
    document.addEventListener("pointerdown", e => {
      const pt = heroPoint(e); if (!pt) return;
      lastUser = performance.now();
      trigger(pt.x, pt.y, lastUser);
      ripples.push({ x: pt.x, y: pt.y, start: lastUser, strength: 1 });  // click splash
      if (ripples.length > 14) ripples.shift();
      canvas.dataset.splashes = String((+canvas.dataset.splashes || 0) + 1);
    }, { passive: true });
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible && !document.hidden) start(); else stop();
    }, { threshold: 0.02 }).observe(hero);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop(); else if (visible) start();
    });
    let resizeTimer;
    addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 160);
    }, { passive: true });
  }
})();


/* ---------- REFERENCE EFFECTS: magnetic, tilt, split-text ---------- */
(function referenceEffects(){
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  /* split-text word reveal on section headings */
  $$(".sec-head h2, .faq-layout h2, .cta-band h2, #about h2, #numbers h2").forEach(h=>{
    if(h.dataset.split) return; h.dataset.split="1"; h.classList.add("split-text");
    const walk=node=>{ [...node.childNodes].forEach(n=>{
      if(n.nodeType===3){ const frag=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w=>{ if(!w) return;
          if(/^\s+$/.test(w)) frag.appendChild(document.createTextNode(" "));
          else { const sp=document.createElement("span"); sp.className="split-word"; sp.textContent=w; frag.appendChild(sp);} });
        node.replaceChild(frag,n);
      } else if(n.nodeType===1) walk(n); }); };
    walk(h);
    h.querySelectorAll(".split-word").forEach((w,i)=>w.style.transitionDelay=(i*55)+"ms");
  });
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("split-in"); io.unobserve(e.target);} }),{threshold:.35});
  $$(".split-text").forEach(h=>io.observe(h));
  if(reduced || !fine) return;
  /* magnetic pull: primary buttons + floating buttons */
  $$(".magnetic, .float-btn, .btn-grad, .btn-navy").forEach(el=>{ el.classList.add("magnetic");
    el.addEventListener("mousemove",e=>{ const r=el.getBoundingClientRect();
      const x=(e.clientX-r.left-r.width/2)/r.width, y=(e.clientY-r.top-r.height/2)/r.height;
      el.style.transform=`translate(${x*10}px,${y*8}px)`; });
    el.addEventListener("mouseleave",()=>{ el.style.transform=""; });
  });
  /* subtle 3D tilt on cards (delegated so re-rendered portfolio works) */
  document.addEventListener("mousemove",e=>{
    const card=e.target.closest(".tilt"); if(!card) return;
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(900px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*6).toFixed(2)}deg) translateY(-5px)`;
  });
  document.addEventListener("mouseout",e=>{
    const card=e.target.closest(".tilt");
    if(card && !card.contains(e.relatedTarget)) card.style.transform="";
  });
})();

/* ---------- SAME-TO-SAME EFFECTS v2: sticky header, consultation popup,
   lightbox, spotlight hover, custom cursor, shader/cloud canvases ---------- */
(function stickyHeader(){
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive:true }); onScroll();
})();

/* consultation popup (EN/BN) — reference has proposal + consultation popups */
const consultModal = $("#consultModal"), consultForm = $("#consultForm");
$("#consultService").innerHTML = `<option value="">Select Service</option>` + serviceOptions.map(o => `<option>${esc(o)}</option>`).join("");
const I18N = {
  en:{title:"Free Project Consultation",sub:"Tell us about your project and our team will reach out within 24 hours.",name:"Name",phone:"Phone",email:"Email *",serviceLabel:"SERVICE",message:"Message",submit:"SUBMIT",direct:"💬 MESSAGE US ON MESSENGER"},
  bn:{title:"ফ্রি আইটি কনসালটেন্সি পেতে আপনার তথ্য প্রদান করুন",sub:"আপনার প্রজেক্ট সম্পর্কে জানান, আমাদের টিম ২৪ ঘণ্টার মধ্যে যোগাযোগ করবে।",name:"নাম",phone:"ফোন",email:"ইমেইল *",serviceLabel:"সার্ভিস",message:"বার্তা",submit:"সাবমিট",direct:"💬 Messenger-এ মেসেজ করুন"}
};
let consultLang = "en";
function setConsultLang(lang){
  consultLang = lang;
  const t = I18N[lang];
  $("#consultTitle").textContent = t.title; $("#consultSub").textContent = t.sub;
  $$("#consultModal [data-i18n]").forEach(el => { const k = el.dataset.i18n; if (t[k]) el.textContent = t[k]; });
  $$("#consultModal [data-i18n-ph]").forEach(el => { const k = el.dataset.i18nPh; if (t[k]) el.placeholder = t[k]; });
  $$(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  consultModal.classList.toggle("bn", lang === "bn");
}
$$(".lang-btn").forEach(b => b.addEventListener("click", () => setConsultLang(b.dataset.lang)));
function openConsult(){ closeMobile(); closeStory(); closeQuote(); consultModal.hidden = false; document.body.style.overflow = "hidden"; consultForm.elements.name.focus(); }
function closeConsult(){ if (!consultModal.hidden){ consultModal.hidden = true; document.body.style.overflow = ""; } }
document.addEventListener("click", e => { if (e.target.closest("[data-open-consult]")) openConsult(); });
$$("[data-close-consult]").forEach(b => b.addEventListener("click", closeConsult));
consultModal.addEventListener("click", e => { if (e.target === consultModal) closeConsult(); });
consultForm.addEventListener("submit", async e => {
  e.preventDefault();
  const f = consultForm.elements, errors = {};
  if (f.phone.value.trim() && !/^[+\d][\d\s-]{6,}$/.test(f.phone.value.trim())) errors.cphone = consultLang === "bn" ? "সঠিক ফোন নাম্বার লিখুন।" : "Please enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())) errors.cemail = consultLang === "bn" ? "সঠিক ইমেইল লিখুন।" : "Please enter a valid email.";
  if (!f.service.value) errors.cservice = consultLang === "bn" ? "সার্ভিস সিলেক্ট করুন।" : "Please select a service.";
  consultForm.querySelector('[data-err="cname"]').textContent = errors.cname || "";
  consultForm.querySelector('[data-err="cphone"]').textContent = errors.cphone || "";
  consultForm.querySelector('[data-err="cemail"]').textContent = errors.cemail || "";
  consultForm.querySelector('[data-err="cservice"]').textContent = errors.cservice || "";
  f.phone.classList.toggle("invalid", !!errors.cphone); f.email.classList.toggle("invalid", !!errors.cemail); f.service.classList.toggle("invalid", !!errors.cservice);
  if (Object.keys(errors).length) return;
  const text = ["Assalamu alaikum Webcraft Digital Solution! I would like a free consultation.",
    ...(f.name.value.trim() ? [`Name: ${f.name.value.trim()}`] : []),
    ...(f.phone.value.trim() ? [`Phone/WhatsApp: ${f.phone.value.trim()}`] : []),
    `Email: ${f.email.value.trim()}`,
    `Service: ${f.service.value}`,
    ...(f.message.value.trim() ? [`Message: ${f.message.value.trim()}`] : [])].join("\n");
  try { await navigator.clipboard.writeText(text); } catch {
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch {} ta.remove();
  }
  $("#consultSuccess").hidden = false;
  window.open(CONFIG.messenger, "_blank", "noopener");
});

/* lightbox (glightbox equivalent) for portfolio + stories */
const lightbox = $("#lightbox");
let lbItems = [], lbIndex = 0;
function showLb(i){
  lbIndex = (i + lbItems.length) % lbItems.length;
  const it = lbItems[lbIndex];
  $("#lbVisual").style.background = it.grad;
  $("#lbVisual").innerHTML = it.img ? `<img src="${it.img}" alt="${esc(it.title)} preview">` : `<strong>${esc(it.title)}</strong>`;
  $("#lbCat").textContent = it.cat; $("#lbTitle").textContent = it.title; $("#lbDesc").textContent = it.desc;
  $("#lbActions").innerHTML = (it.url && it.url.startsWith("http")
    ? `<a class="btn btn-grad" href="${it.url}" target="_blank" rel="noopener">Visit live site ↗</a>` : "")
    + `<button class="btn btn-navy" data-lb-quote>REQUEST A QUOTE</button>`;
  $("#lbActions [data-lb-quote]").addEventListener("click", () => { closeLb(); openQuote(it.cat); });
}
function openLb(items, i){ lbItems = items; lightbox.hidden = false; document.body.style.overflow = "hidden"; showLb(i); }
function closeLb(){ if (!lightbox.hidden){ lightbox.hidden = true; document.body.style.overflow = ""; } }
$$("[data-close-lb]").forEach(b => b.addEventListener("click", closeLb));
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLb(); });
$(".lb-prev").addEventListener("click", () => showLb(lbIndex - 1));
$(".lb-next").addEventListener("click", () => showLb(lbIndex + 1));
document.addEventListener("keydown", e => {
  if (e.key === "Escape"){ closeConsult(); closeLb(); }
  if (!lightbox.hidden && e.key === "ArrowLeft") showLb(lbIndex - 1);
  if (!lightbox.hidden && e.key === "ArrowRight") showLb(lbIndex + 1);
});
document.addEventListener("click", e => {
  const card = e.target.closest(".pf-card");
  if (card && !e.target.closest("a,button")){
    const list = filteredProjects();
    openLb(list.map(p => ({title:p.name, cat:p.cat + " — " + p.label, desc:p.desc, grad:p.grad, url:p.url, img:`assets/img/pf-${PROJECTS.indexOf(p) + 1}.svg`})), +card.dataset.lb || 0);
    return;
  }
  const tile = e.target.closest(".story-tile");
  if (tile){
    const tiles = $$(".story-tile"); const idx = tiles.indexOf(tile) % STORIES.length;
    openLb(STORIES.map((s, i) => ({title:s[1], cat:s[0], desc:s[2], grad:s[3], url:"", img:`assets/img/${STORY_IMG[i]}.svg`})), idx);
  }
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.classList?.contains("story-tile")) e.target.click();
});

/* spotlight hover (reference data-spotlight x20) */
document.addEventListener("pointermove", e => {
  const el = e.target.closest("[data-spotlight]"); if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
  el.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
}, { passive:true });

/* custom cursor dot + trailing ring (desktop fine pointer only) */
(function customCursor(){
  if (reduced || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  const dot = $("#cursorDot"), ring = $("#cursorRing");
  let x = -100, y = -100, rx = -100, ry = -100, down = false;
  document.body.classList.add("has-cursor");
  const paintDot = () => { dot.style.transform = `translate(${x}px,${y}px) scale(${down ? .65 : 1})`; };
  addEventListener("pointermove", e => {
    x = e.clientX; y = e.clientY; paintDot();
    ring.classList.toggle("cursor-hover", !!e.target.closest("a,button,.tilt,input,select,textarea,.chip"));
  }, { passive:true });
  addEventListener("pointerdown", e => {
    x = e.clientX; y = e.clientY; down = true; paintDot();
    ring.classList.add("cursor-down");
    const pulse = document.createElement("span");
    pulse.className = "cursor-pulse";
    pulse.style.setProperty("--px", x + "px"); pulse.style.setProperty("--py", y + "px");
    document.body.appendChild(pulse);
    setTimeout(() => pulse.remove(), 600);
  }, { passive:true });
  const release = () => { down = false; paintDot(); ring.classList.remove("cursor-down"); };
  addEventListener("pointerup", release, { passive:true });
  addEventListener("pointercancel", release, { passive:true });
  (function loop(){ rx += (x - rx) * .16; ry += (y - ry) * .16;
    ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
})();

/* ambient background canvases: services shader + CTA cloud field */
function ambientCanvas(id, mode){
  const canvas = document.getElementById(id); if (!canvas) return;
  const host = canvas.parentElement, ctx = canvas.getContext("2d");
  let W = 0, H = 0, raf = 0, running = false, visible = false;
  const mouse = { x:-9999, y:-9999, active:false };
  const blobs = Array.from({length: mode === "cloud" ? 26 : 40}, (_, i) => ({
    x: Math.random(), y: Math.random(), r: 40 + Math.random() * 130,
    vx: (Math.random() - .5) * .00022, vy: (Math.random() - .5) * .00016, p: i * 1.7
  }));
  function build(){
    const r = host.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function frame(now){
    if (!running) return;
    const t = now * .001;
    ctx.clearRect(0, 0, W, H);
    blobs.forEach(b => {
      b.x = (b.x + b.vx + 1) % 1; b.y = (b.y + b.vy + 1) % 1;
      let x = b.x * W + Math.sin(t * .4 + b.p) * 18, y = b.y * H + Math.cos(t * .3 + b.p) * 14;
      if (mouse.active){
        const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 240 && d > 1){ const s = (1 - d / 240) * 34; x += dx / d * s; y += dy / d * s; }
      }
      const g = ctx.createRadialGradient(x, y, 0, x, y, b.r);
      const col = mode === "cloud" ? "56,189,248" : "34,211,238";
      g.addColorStop(0, `rgba(${col},${mode === "cloud" ? .16 : .10})`);
      g.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, b.r, 0, Math.PI * 2); ctx.fill();
    });
    canvas.dataset.frame = String((+canvas.dataset.frame || 0) + 1);
    raf = requestAnimationFrame(frame);
  }
  function start(){ if (!running && !reduced){ running = true; raf = requestAnimationFrame(frame); } }
  function stop(){ running = false; cancelAnimationFrame(raf); }
  build();
  if (reduced){ running = true; frame(0); stop(); return; }
  host.addEventListener("pointermove", e => {
    const r = host.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true;
  }, { passive:true });
  host.addEventListener("pointerleave", () => mouse.active = false);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible && !document.hidden ? start() : stop(); }, { threshold:.02 }).observe(host);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : visible && start());
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 160); }, { passive:true });
}
ambientCanvas("svcShader", "shader");
ambientCanvas("ctaCloud", "cloud");

/* ---------- BUTTERY SMOOTH SCROLLING (inertia wheel, desktop) ---------- */
(function smoothScroll(){
  if (reduced || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  document.documentElement.style.scrollBehavior = "auto";
  let target = scrollY, current = scrollY, raf = null, animating = false;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);
  function step(){
    current += (target - current) * 0.085;
    if (Math.abs(target - current) < 0.5){ current = target; scrollTo(0, current); animating = false; raf = null; return; }
    scrollTo(0, current);
    raf = requestAnimationFrame(step);
  }
  addEventListener("wheel", e => {
    if (e.ctrlKey || document.body.style.overflow === "hidden") return;
    if (e.target.closest && e.target.closest(".modal-card,.mega-menu,.mobile-menu,textarea,select")) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1;
    target = Math.min(maxScroll(), Math.max(0, target + e.deltaY * unit));
    if (!raf){ animating = true; raf = requestAnimationFrame(step); }
  }, { passive:false });
  addEventListener("scroll", () => { if (!animating){ target = current = scrollY; } }, { passive:true });
  const cancel = () => { if (raf) cancelAnimationFrame(raf); raf = null; animating = false; target = current = scrollY; };
  addEventListener("touchstart", cancel, { passive:true });
  addEventListener("keydown", e => { if (["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(e.key)) cancel(); });
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest('a[href^="#"],#backTop')) cancel(); });
})();
