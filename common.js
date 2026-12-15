// Shared rendering for all W2W designs. Each design supplies its own CSS, header and home hero.
(function () {
  const D = window.W2W;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const a = (href, text, cls) => `<a href="${esc(href)}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ""}>${esc(text)}</a>`;
  const bold = s => esc(s).replace(/Sovik Das/g, "<b>Sovik Das</b>");

  const person = (p, kind) => `
    <article class="person ${kind}">
      ${p.img ? `<img class="avatar" src="${esc(p.img)}" alt="Photo of ${esc(p.n)}" loading="lazy">` : `<div class="avatar" aria-hidden="true">${esc(p.n.split(" ").map(w => w[0]).slice(0, 2).join(""))}</div>`}
      <div>
        <h3>${esc(p.n)}</h3>
        <p class="role">${esc(p.d)}${p.y ? ` · ${esc(p.y)}` : ""}</p>
        ${p.r ? `<p class="interest">${esc(p.r)}</p>` : ""}
        <p class="edu">${esc(p.e)}</p>
        <p class="plinks"><span class="mail">${esc(p.m)}</span>${p.l.map(([t, u]) => a(u, t)).join("")}</p>
      </div>
    </article>`;

  const pubItem = p => `
    <li class="pub">
      <span class="yr">${p[0]}</span>
      <div>
        <p class="ptitle">${p[4] ? a(p[4], p[2]) : esc(p[2])}</p>
        <p class="pauth">${bold(p[1])}</p>
        <p class="pvenue"><i>${esc(p[3])}</i>${p[5] ? ` <span class="metric">${esc(p[5])}</span>` : ""}</p>
      </div>
    </li>`;
  const confItem = c => `
    <li class="pub">
      <span class="yr">${c[0]}</span>
      <div><p class="ptitle">${esc(c[2])}</p><p class="pauth">${bold(c[1])}</p><p class="pvenue">${esc(c[3])}</p></div>
    </li>`;

  const V = {};

  V.research = () => `
    <section class="band"><div class="wrap">
      <h1>Research</h1>
      <p class="lede">We develop electrochemical and bio-electrochemical technologies that treat waste streams while recovering something of value: clean water, green hydrogen, chemicals and materials.</p>
      <ol class="areas">${D.research.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}</ol>
      ${D.researchImg ? `<img class="wide" src="${esc(D.researchImg)}" alt="Diagram of the lab's research: waste streams treated by electrochemistry for removal of emerging contaminants and resource recovery" loading="lazy">` : ""}
    </div></section>
    <section class="band alt"><div class="wrap">
      <h2>Notable projects</h2>
      <ul class="tiles">${D.notable.map((t, k) => { const ph = (D.notablePhotos || {})[k] || []; return `<li class="${ph.length ? "hasph" : ""}">${ph.length ? `<div class="strip">${ph.map(u => `<img src="${esc(u)}" alt="Photo: ${esc(t)}" loading="lazy">`).join("")}</div>` : ""}<p>${esc(t)}</p></li>`; }).join("")}</ul>
    </div></section>
    <section class="band"><div class="wrap">
      <h2>Books</h2>
      <ul class="books">${D.books.map(b => `<li><p class="btitle">${a(b[4], b[2])}</p><p>${esc(b[0])} (${b[1]})</p><p class="pvenue">${esc(b[3])}</p></li>`).join("")}</ul>
    </div></section>
    <section class="band alt"><div class="wrap">
      <h2>Editorial roles</h2>
      <ul class="editorial">${D.editorial.map(e => `<li><span class="erole">${esc(e[0])}</span>${a(e[4], e[1])}<span class="pvenue">${esc(e[2])}${e[3] ? " · " + esc(e[3]) : ""}</span></li>`).join("")}</ul>
      <p class="note">Ongoing special issue: ${a(D.specialIssue[2], D.specialIssue[0])}, ${esc(D.specialIssue[1])}.</p>
    </div></section>`;

  V.people = () => `
    <section class="band"><div class="wrap">
      <h1>People</h1>
      <article class="pi-card">
        ${D.pi.img ? `<img class="avatar big" src="${esc(D.pi.img)}" alt="Photo of ${esc(D.pi.short)}">` : `<div class="avatar big" aria-hidden="true">SD</div>`}
        <div>
          <h2>${esc(D.pi.name)}</h2>
          <p class="role">${esc(D.pi.role)}, ${esc(D.pi.dept)}, ${esc(D.pi.inst)}</p>
          ${D.pi.bio.map(p => `<p>${esc(p)}</p>`).join("")}
          <p class="plinks">${a(D.pi.cv, "Full CV", "btn")}${D.pi.profiles.map(([t, u]) => a(u, t)).join("")}</p>
        </div>
      </article>
      <h2>Postdoctoral fellow</h2><div class="people">${D.team.postdoc.map(p => person(p, "pd")).join("")}</div>
      <h2>PhD research scholars</h2><div class="people">${D.team.phd.map(p => person(p, "phd")).join("")}</div>
      <h2>M. Tech students</h2><div class="people">${D.team.mtech.map(p => person(p, "mt")).join("")}</div>
      <h2>Staff</h2><div class="people">${D.team.staff.map(p => person(p, "st")).join("")}</div>
    </div></section>
    <section class="band alt"><div class="wrap">
      <h2>Alumni</h2>
      <ul class="alumni">${D.alumni.map(x => `<li>${x[4] ? `<img class="avatar" src="${esc(x[4])}" alt="Photo of ${esc(x[0])}" loading="lazy">` : ""}<h3>${esc(x[0])}</h3><p>${esc(x[1])}, ${esc(x[2])}</p><p class="pvenue">At IIT Delhi: ${esc(x[3])}</p></li>`).join("")}</ul>
    </div></section>`;

  V.publications = () => {
    const years = [...new Set(D.pubs.map(p => p[0]))];
    return `
    <section class="band"><div class="wrap">
      <h1>Publications</h1>
      <div class="counts"><p><b>${D.pubCounts.journal}</b> journal publications</p><p><b>${D.pubCounts.conf}</b> conference and workshop papers</p><p><b>${D.books.length}</b> books</p></div>
      <div class="controls">
        <input id="q" type="search" placeholder="Search titles, authors, journals" aria-label="Search publications">
        <div class="chips" role="group" aria-label="Type">
          <button data-t="j" class="on">Journal</button><button data-t="c">Conferences</button>
        </div>
        <div class="chips" role="group" aria-label="Year" id="yrs"><button data-y="all" class="on">All years</button>${years.map(y => `<button data-y="${y}">${y}</button>`).join("")}</div>
      </div>
      <p class="note" id="pcount"></p>
      <ol class="pubs" id="plist"></ol>
      <p class="note">The journal list shows papers from the last five years, as on the current site. Earlier papers are on ${a(D.pi.profiles[0][1], "Google Scholar")}.</p>
    </div></section>`;
  };

  const pubsWire = () => {
    let t = "j", y = "all";
    const q = document.getElementById("q"), list = document.getElementById("plist"), cnt = document.getElementById("pcount"), yrs = document.getElementById("yrs");
    const draw = () => {
      const s = q.value.trim().toLowerCase();
      const src = t === "j" ? D.pubs : D.confs;
      const f = src.filter(p => (y === "all" || String(p[0]) === y) && (!s || p.join(" ").toLowerCase().includes(s)));
      list.innerHTML = f.map(t === "j" ? pubItem : confItem).join("") || `<li class="empty">Nothing matches that search.</li>`;
      cnt.textContent = `Showing ${f.length} of ${src.length} listed ${t === "j" ? "journal papers" : "conference papers"}`;
    };
    const setYears = () => {
      const ys = [...new Set((t === "j" ? D.pubs : D.confs).map(p => p[0]))];
      yrs.innerHTML = `<button data-y="all" class="on">All years</button>` + ys.map(v => `<button data-y="${v}">${v}</button>`).join("");
      y = "all";
    };
    document.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
      t = b.dataset.t; document.querySelectorAll("[data-t]").forEach(x => x.classList.toggle("on", x === b)); setYears(); draw();
    });
    yrs.onclick = e => { const b = e.target.closest("button"); if (!b) return; y = b.dataset.y; yrs.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
    q.oninput = draw; draw();
  };

  V.projects = () => `
    <section class="band"><div class="wrap">
      <h1>Projects</h1>
      <div class="counts"><p><b>${esc(D.fundingTotals.research)}</b> research funding</p><p><b>${esc(D.fundingTotals.consultancy)}</b> consultancy funding</p><p><b>${[...D.research_projects.map(p => p[4]), ...D.consultancy.map(p => p[3])].filter(x => x === "Ongoing").length}</b> ongoing projects</p></div>
      <p class="note">Totals exclude taxes.</p>
      <h2>Research projects</h2>
      <ul class="rprojects">${D.research_projects.map(p => `<li><span class="status ${p[4].toLowerCase()}">${esc(p[4])}</span><h3>${esc(p[0])}</h3><p>${esc(p[3])} · ${esc(p[2])} · ${esc(p[1])}</p></li>`).join("")}</ul>
      <h2>Consultancy projects</h2>
      <div class="controls">
        <input id="cq" type="search" placeholder="Search by project, client or place" aria-label="Search consultancy projects">
        <div class="chips" role="group" aria-label="Status" id="cs"><button data-s="all" class="on">All</button><button data-s="Ongoing">Ongoing</button><button data-s="Completed">Completed</button></div>
      </div>
      <p class="note" id="ccount"></p>
      <ul class="cprojects" id="clist"></ul>
    </div></section>`;

  const projWire = () => {
    let s = "all";
    const q = document.getElementById("cq"), list = document.getElementById("clist"), cnt = document.getElementById("ccount"), cs = document.getElementById("cs");
    const draw = () => {
      const k = q.value.trim().toLowerCase();
      const f = D.consultancy.filter(p => (s === "all" || p[3] === s) && (!k || p.join(" ").toLowerCase().includes(k)));
      list.innerHTML = f.map(p => `<li><span class="status ${p[3].toLowerCase()}">${esc(p[3])}</span><p class="ctitle">${esc(p[0])}</p><p class="pvenue">${esc(p[2])}${p[1] !== "PI" ? " · " + esc(p[1]) : ""}</p></li>`).join("") || `<li class="empty">Nothing matches that search.</li>`;
      cnt.textContent = `Showing ${f.length} of ${D.consultancy.length}`;
    };
    cs.onclick = e => { const b = e.target.closest("button"); if (!b) return; s = b.dataset.s; cs.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
    q.oninput = draw; draw();
  };

  V.teaching = () => `
    <section class="band"><div class="wrap">
      <h1>Teaching</h1>
      <div class="cols2">
        <div><h2>Undergraduate</h2><ul class="courses">${D.teaching.ug.map(c => `<li><span class="code">${esc(c[0])}</span>${esc(c[1])}</li>`).join("")}</ul></div>
        <div><h2>Postgraduate</h2><ul class="courses">${D.teaching.pg.map(c => `<li><span class="code">${esc(c[0])}</span>${esc(c[1])}</li>`).join("")}</ul></div>
      </div>
    </div></section>
    <section class="band alt"><div class="wrap">
      <h2>Open tools from the lab</h2>
      <ul class="tools">${D.tools.map(([t, u]) => `<li>${a(u, t)}</li>`).join("")}</ul>
    </div></section>`;

  V.resources = () => `
    <section class="band"><div class="wrap">
      <h1>Facilities</h1>
      <h2>Instruments</h2>
      <ul class="instruments">${D.instruments.map(i => `<li>${i[3] ? `<img class="ph" src="${esc(i[3])}" alt="${esc(i[0])}" loading="lazy">` : ""}<h3>${esc(i[0])}</h3><p class="make">${esc(i[1])}</p><p>${esc(i[2])}</p></li>`).join("")}</ul>
    </div></section>
    <section class="band alt"><div class="wrap">
      <h2>Laboratory repository of micro and macro species</h2>
      <ul class="species">${D.species.map(s => `<li>${s[4] ? `<img class="ph wide-ph" src="${esc(s[4])}" alt="${esc(s[0])}" loading="lazy">` : ""}<h3><i>${esc(s[0])}</i></h3><p class="make">${esc(s[1])}</p><p><b>Source:</b> ${esc(s[2])}</p><p><b>Applications:</b> ${esc(s[3])}</p></li>`).join("")}</ul>
    </div></section>
    <section class="band"><div class="wrap">
      <h2>Useful links</h2>
      <ul class="tools">${D.links.map(([t, u]) => `<li>${a(u, t)}</li>`).join("")}</ul>
    </div></section>`;

  V.news = () => `
    <section class="band"><div class="wrap">
      <h1>Media coverage</h1>
      <ul class="media">${D.media.map(m => `<li><p class="outlet">${esc(m[2])}</p><h3>${a(m[3], m[0])}</h3><p>${esc(m[1])}</p></li>`).join("")}</ul>
      ${D.mediaPhotos ? `<h2>In pictures</h2><div class="gallery">${D.mediaPhotos.map(u => `<img src="${esc(u)}" alt="Media coverage and recognition photo" loading="lazy">`).join("")}</div>` : ""}
      <h2>Videos</h2>
      <ul class="videos">${D.videos.map((v, i) => `<li>${a("https://www.youtube.com/watch?v=" + v, "Watch video " + (i + 1) + " on YouTube")}</li>`).join("")}<li>${a(D.contact.youtube, "W2W Lab YouTube channel")}</li></ul>
    </div></section>`;

  V.contact = () => `
    <section class="band"><div class="wrap">
      <h1>Contact and join us</h1>
      <ul class="openings">${D.contact.openings.map(o => `<li><p>${esc(o[0])}</p>${a(o[2], o[1], "btn")}</li>`).join("")}</ul>
      <div class="cols2 contact">
        <div>
          <h2>Address</h2><p>${esc(D.contact.address)}</p>
          <p>${a(D.contact.map, "Open in Google Maps")}</p>
        </div>
        <div>
          <h2>Reach us</h2>
          <p>Office: ${esc(D.contact.phone)}</p>
          <p>Email: ${D.contact.emails.map(e => `<span class="mail">${esc(e)}</span>`).join(" · ")}</p>
          <p>${a(D.contact.booking, "Check availability and book a meeting", "btn")}</p>
          <p>${a(D.contact.youtube, "W2W Lab on YouTube")}</p>
        </div>
      </div>
    </div></section>`;

  const wires = { publications: pubsWire, projects: projWire };

  window.W2WSite = function ({ home, after }) {
    const main = document.getElementById("main");
    const views = { home, ...V };
    const show = () => {
      let k = location.hash.slice(1) || "home";
      if (!views[k]) k = "home";
      main.innerHTML = views[k]();
      document.querySelectorAll("nav a[href^='#']").forEach(x => x.toggleAttribute("aria-current", x.getAttribute("href") === "#" + k));
      wires[k] && wires[k]();
      after && after(k);
      window.scrollTo(0, 0);
      document.body.classList.remove("menu");
    };
    addEventListener("hashchange", show);
    show();
    const mb = document.getElementById("menubtn");
    if (mb) mb.onclick = () => document.body.classList.toggle("menu");
  };
  window.W2WUtil = { esc, a, bold, pubItem, D };
})();
