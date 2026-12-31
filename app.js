/*
 * Shared layout and page rendering. Most content edits belong in content.js.
 * No external JavaScript, tracking, cookies or build tools are used.
 */
(() => {
  "use strict";
  const S = window.SITE;
  const page = document.body.dataset.page;
  const $ = (selector) => document.querySelector(selector);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  // Simple, local line icons. Each is decorative; its adjacent text names the action.
  const paths = {
    code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
    book: '<path d="M12 7c-2-2-5-3-9-2v14c4-1 7 0 9 2 2-2 5-3 9-2V5c-4-1-7 0-9 2v14"/>',
    flask: '<path d="M9 3h6M10 3v7l-6 9a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2l-6-9V3M7 15h10"/>',
    pen: '<path d="m13 5 6 6M4 20l5-1 11-11a2 2 0 0 0-4-4L5 15zM4 20h16"/>',
    projects: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    github: '<path d="M9 19c-4 1-4-2-6-2m12 4v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6-1.5 6-6.5a5 5 0 0 0-1.3-3.5 4.8 4.8 0 0 0-.1-3.5S17.5.7 15 3a13.4 13.4 0 0 0-7 0C5.5.7 4.3 1 4.3 1a4.8 4.8 0 0 0-.1 3.5A5 5 0 0 0 3 8c0 5 3 6.2 6 6.5a3.4 3.4 0 0 0-.9 2.6V21"/>'
  };
  function icon(name) {
    const node = el("span");
    node.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || "") + '</svg>';
    return node.firstChild;
  }
  function link(label, url, cls = "", iconName = "", openInNewTab = false) {
    const a = el("a", cls);
    a.href = url;
    // Internal links stay in this tab unless a project opts into a new tab.
    const destination = new URL(url, window.location.href);
    const isExternal = /^https?:$/.test(destination.protocol) && destination.origin !== window.location.origin;
    const isPDF = /\.pdf$/i.test(destination.pathname);
    if (openInNewTab || isExternal || isPDF) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", label + " (opens in a new tab)");
      a.title = "Opens in a new tab";
    }
    if (iconName) a.append(icon(iconName));
    a.append(document.createTextNode(label));
    return a;
  }
  function actions(...items) {
    const row = el("div", "actions");
    items.forEach(item => row.append(link(...item)));
    return row;
  }
  function setText(selector, value) { const n = $(selector); if (n) n.textContent = value; }
  function setLink(selector, label, url) { const n = $(selector); if (n) { n.textContent = label; n.href = url; } }

  // Header and footer are shared by every page.
  const header = $(".site-header");
  const headerWrap = el("div", "wrap header-inner");
  const brand = link(S.name, "index.html", "brand");
  brand.append(el("span", "brand-dot", "."));
  headerWrap.append(brand);
  const menuButton = el("button", "menu-toggle");
  menuButton.type = "button";
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-controls", "primary-nav");
  menuButton.append(icon("menu"), document.createTextNode("Menu"));
  const nav = el("nav", "nav");
  nav.id = "primary-nav";
  nav.setAttribute("aria-label", "Main navigation");
  [
    ["Home", "index.html", "home"], ["Tools & Software", "tools.html", "tools"],
    ["Side Projects", "side-projects.html", "projects"],
    ["Publications", S.links.orcid, "publications"], ["Research", "research.html", "research"],
    ["CV", S.links.cv, "cv"], ["Blog", S.links.blog, "blog"]
  ].forEach(([label, url, key]) => {
    const a = link(label, url);
    if (key === page) a.setAttribute("aria-current", "page");
    nav.append(a);
  });
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  headerWrap.append(menuButton, nav);
  header.append(headerWrap);

  const footer = $(".site-footer");
  const footerWrap = el("div", "wrap footer-inner");
  footerWrap.append(el("div", "footer-name", S.footer));
  const socials = el("nav", "social-links");
  socials.setAttribute("aria-label", "Professional and social profiles");
  [
    ["GitHub", S.links.github], ["LinkedIn", S.links.linkedin], ["ORCID", S.links.orcid],
    ["ResearchGate", S.links.researchgate], ["X", S.links.x], ["Bluesky", S.links.bluesky]
  ].forEach(([label, url]) => socials.append(link(label, url)));
  if (S.email) socials.append(link("Contact", "mailto:" + S.email));
  footerWrap.append(socials);
  footer.append(footerWrap);

  if (page === "home") {
    setText("#name", S.name);
    setText("#tagline", S.tagline);
    setText("#role", S.role);
    setText("#bio", S.bio);
    const photo = $("#portrait");
    photo.src = S.portrait; photo.alt = S.portraitAlt;
    setText("#photo-caption", S.name + ", " + S.degree);
    $("#hero-actions").append(
      link("View CV", S.links.cv, "button button-primary", "file"),
      link("GitHub", S.links.github, "button button-secondary", "github")
    );
    if (S.email) $("#hero-actions").append(link("Contact", "mailto:" + S.email, "button button-secondary"));
    if (S.quote) setText("#quote", S.quote);
    const cards = [
      { title: "Tools & Software", icon: "code", desc: S.tileDescriptions.tools, links: [["Explore tools", "tools.html"]] },
      { title: "Publications", icon: "book", desc: S.tileDescriptions.publications, links: [["ORCID", S.links.orcid], ["PubMed", S.links.pubmed]] },
      { title: "Research", icon: "flask", desc: S.tileDescriptions.research, links: [["Research groups", "research.html"]] },
      { title: "Blog", icon: "pen", desc: S.tileDescriptions.blog, links: [["Visit blog", S.links.blog]] },
      { title: "Side Projects", icon: "projects", desc: S.tileDescriptions.projects, links: [["Explore projects →", "side-projects.html"]] }
    ];
    cards.forEach(item => {
      const card = el("article", "card card-" + item.icon), iconBox = el("div", "card-icon");
      iconBox.append(icon(item.icon));
      card.append(iconBox, el("h3", "", item.title), el("p", "", item.desc));
      const links = el("div", "card-links");
      item.links.forEach(([label, url]) => links.append(link(label, url)));
      card.append(links); $("#home-cards").append(card);
    });
    S.labs.forEach(lab => {
      const item = el("div", "affiliation");
      item.append(el("strong", "", lab.institution), el("small", "", lab.name), link("Group website", lab.url));
      $("#home-labs").append(item);
    });
  }

  if (page === "tools" || page === "projects") {
    const entries = page === "tools" ? S.tools : S.sideProjects;
    entries.forEach(tool => {
      const card = el("article", "project");
      if (tool.illustration) {
        const art = el("img", "project-art");
        art.src = tool.illustration;
        art.alt = "";
        card.append(art);
      }
      card.append(el("p", "meta", tool.category), el("h2", "", tool.name), el("p", "", tool.description));
      if (tool.tags && tool.tags.length) {
        const tags = el("ul", "tags");
        tool.tags.forEach(tag => tags.append(el("li", "", tag)));
        card.append(tags);
      }
      const buttons = actions([tool.linkLabel || "Open project", tool.url, "button button-primary", "", tool.openInNewTab]);
      if (tool.publicationUrl) {
        buttons.append(link("Read publication", tool.publicationUrl, "button button-secondary"));
      }
      for (const [label, url] of tool.links || []) {
        buttons.append(link(label, url, "button button-secondary"));
      }
      card.append(buttons);
      $("#tool-list").append(card);
    });
    if (page === "tools") {
      $("#github-section").append(actions(["View GitHub profile", S.links.github, "button button-secondary", "github"]));
    }
  }

  if (page === "research") {
    S.interests.forEach(interest => $("#interest-list").append(el("li", "", interest)));
    S.labs.forEach(lab => {
      const card = el("article", "lab");
      card.append(el("p", "meta", lab.institution), el("h2", "", lab.name), el("p", "", lab.group), el("p", "", lab.description));
      card.append(actions(["Visit laboratory website", lab.url, "button button-primary"]));
      $("#lab-list").append(card);
    });
  }

  if (page === "cv") {
    if (S.links.cv && S.links.cv !== "cv.html") {
      setText("#cv-message", "View the latest version of my curriculum vitae.");
      $("#cv-actions").append(link("View CV (PDF)", S.links.cv, "button button-primary", "file"));
    } else {
      setText("#cv-message", "My updated curriculum vitae will be available here. In the meantime, you can find my research and professional background on these profiles.");
      $("#cv-actions").append(link("ORCID", S.links.orcid, "button button-primary"), link("LinkedIn", S.links.linkedin, "button button-secondary"));
    }
  }
})();
