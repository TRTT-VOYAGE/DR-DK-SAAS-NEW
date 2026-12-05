/* DR-DK category + repository-folder navigation for the SaaS showroom. */
(() => {
  "use strict";
  if (typeof document === "undefined" || document.getElementById("drdk-category-menu")) return;
  const root = document.querySelector(".shell.header-inner");
  const cards = Array.from(document.querySelectorAll(".tool-card"));
  if (!root || !cards.length) return;

  const folders = [
    { label: ".github", path: ".github", description: "Governance and workflow configuration" },
    { label: "docs", path: "docs", description: "Project documentation and governance" },
    { label: "navigation", path: "navigation", description: "Navigation catalogues and menu data" },
    { label: "saas", path: "saas", description: "SaaS command centre pages" },
    { label: "saas_mvp", path: "saas_mvp", description: "Standalone SaaS MVP applications" },
    { label: "scripts", path: "scripts", description: "Repository automation and audit scripts" },
    { label: "tests", path: "tests", description: "Automated validation and regression tests" }
  ];
  const folderBase = "https://github.com/TRTT-VOYAGE/DR-DK-SAAS-NEW/tree/main/";
  const categoryGroups = new Map();
  cards.forEach(card => {
    const category = card.dataset.category || "Other tools";
    if (!categoryGroups.has(category)) categoryGroups.set(category, []);
    const link = card.querySelector(".launch-link");
    const title = card.querySelector("h3");
    if (link && title) categoryGroups.get(category).push({
      label: title.textContent.trim(),
      href: new URL(link.getAttribute("href"), document.baseURI).href,
      description: (card.querySelector(".tool-description") || {}).textContent || ""
    });
  });
  const extraGroups = [
    { label: "SaaS MVP applications", items: [
      ["AI Channel Adapter","saas_mvp/ai_channel_adapter.html"],["AI Content Engine","saas_mvp/ai_content_engine.html"],
      ["AI Context Chunker","saas_mvp/ai_context_chunker.html"],["AI Cost Estimator","saas_mvp/ai_cost_estimator.html"],
      ["AI Fact Verifier","saas_mvp/ai_fact_verifier.html"],["AI JSON Formatter","saas_mvp/ai_json_formatter.html"],
      ["AI Meeting Summarizer","saas_mvp/ai_meeting_summarizer.html"],["AI Prompt Studio","saas_mvp/ai_prompt_studio.html"],
      ["AI ROI Calculator","saas_mvp/ai_roi_calculator.html"],["Bangladesh Cafe Bill SaaS","saas_mvp/bd_cafe_bill_saas.html"],
      ["Case Study Builder","saas_mvp/case_study_builder.html"],["Demo Proposal Builder","saas_mvp/demo_proposal_builder.html"],
      ["Lead Outreach Tracker","saas_mvp/lead_outreach_tracker.html"],["Offer Page Builder","saas_mvp/offer_page_builder.html"],
      ["Quote & Invoice Tool","saas_mvp/quote_invoice_tool.html"],["Scope Checklist Builder","saas_mvp/scope_checklist_builder.html"],
      ["SEO Snippet Builder","saas_mvp/seo_snippet_builder.html"],["Social Hook Studio","saas_mvp/social_hook_studio.html"],
      ["Sovereign AI OS","saas_mvp/sovereign_ai_os.html"],["Travel Budget Planner","saas_mvp/travel_budget_planner.html"],
      ["SaaS MVP Index","saas_mvp/index.html"]
    ]},
    { label: "500 Tools", items: [["500 Tools Command Center","saas/500-tools-command-center.html"],["500 Tools Catalogue","500-TOOLS-LIST.md"],["Tools Catalogue","TOOLS-CATALOG.md"]] }
  ];
  const nav = document.createElement("nav");
  nav.id = "drdk-category-menu";
  nav.setAttribute("aria-label", "DR-DK showroom categories and repository folders");
  nav.innerHTML = '<div class="dcm-bar"><strong>👑💎 Browse all</strong><button type="button" class="dcm-toggle" aria-expanded="false">Open categories</button><input class="dcm-search" type="search" aria-label="Search every tool and folder" placeholder="Search tools, SaaS pages and folders"></div><div class="dcm-panel" hidden><div class="dcm-grid"></div><section class="dcm-folders"><h3>Repository folders</h3><div class="dcm-folder-links"></div></section></div>';
  const style = document.createElement("style");
  style.textContent = `
    #drdk-category-menu{--dcm-gold:#d6a542;--dcm-pink:#e98baf;background:#171d39;border:1px solid rgba(214,165,66,.55);border-radius:14px;margin:18px auto 0;padding:12px;color:#fff}
    #drdk-category-menu *{box-sizing:border-box}#drdk-category-menu .dcm-bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
    #drdk-category-menu .dcm-bar strong{color:#ffd700}#drdk-category-menu button,#drdk-category-menu input{font:inherit}
    #drdk-category-menu .dcm-toggle{border:1px solid var(--dcm-gold);border-radius:8px;padding:8px 12px;background:#252d50;color:#fff;cursor:pointer}
    #drdk-category-menu .dcm-search{flex:1;min-width:190px;border:1px solid #82734f;border-radius:8px;padding:9px 12px;background:#fff;color:#111}
    #drdk-category-menu .dcm-panel{padding-top:14px}#drdk-category-menu .dcm-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
    #drdk-category-menu .dcm-group{border-top:2px solid var(--dcm-gold);padding:9px;min-width:0;background:#ffffff08;border-radius:8px}
    #drdk-category-menu h3{margin:0 0 8px;color:var(--dcm-pink);font-size:.95rem}
    #drdk-category-menu a{display:block;color:#f6e8c2;text-decoration:none;padding:6px 7px;border-radius:6px;overflow-wrap:anywhere}
    #drdk-category-menu a:hover,#drdk-category-menu a:focus-visible{outline:2px solid #67e8f9;background:#ffffff12}
    #drdk-category-menu .dcm-desc{display:block;color:#c5c9d8;font-size:.74rem}
    #drdk-category-menu .dcm-folders{border-top:1px solid #ffffff25;margin-top:16px;padding-top:12px}
    #drdk-category-menu .dcm-folder-links{display:flex;flex-wrap:wrap;gap:7px}
    #drdk-category-menu .dcm-folder-links a{border:1px solid #806b3c;background:#ffffff08}
    #drdk-category-menu [hidden]{display:none!important}
    @media(max-width:760px){#drdk-category-menu .dcm-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:480px){#drdk-category-menu .dcm-grid{grid-template-columns:1fr}#drdk-category-menu .dcm-search{flex-basis:100%}}
    @media(prefers-reduced-motion:reduce){#drdk-category-menu *{scroll-behavior:auto!important;transition:none!important}}
  `;
  document.head.appendChild(style);
  const grid = nav.querySelector(".dcm-grid");
  const allGroups = [];
  function addGroup(label, items) {
    const section = document.createElement("section");
    section.className = "dcm-group";
    const heading = document.createElement("h3");
    heading.textContent = label;
    section.appendChild(heading);
    items.forEach(item => {
      const a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      if (item.description) {
        const d = document.createElement("span");
        d.className = "dcm-desc";
        d.textContent = item.description.trim();
        a.appendChild(d);
      }
      section.appendChild(a);
    });
    grid.appendChild(section);
    allGroups.push({ section, label, items });
  }
  categoryGroups.forEach((items, label) => addGroup(label, items));
  extraGroups.forEach(group => addGroup(group.label, group.items.map(([label, path]) => ({
    label, href: folderBase + path, description: path
  }))));
  const folderLinks = nav.querySelector(".dcm-folder-links");
  folders.forEach(folder => {
    const a = document.createElement("a");
    a.href = folderBase + folder.path;
    a.textContent = folder.label + " ↗";
    a.title = folder.description;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    folderLinks.appendChild(a);
  });
  const panel = nav.querySelector(".dcm-panel");
  const toggle = nav.querySelector(".dcm-toggle");
  toggle.addEventListener("click", () => {
    const open = panel.hidden;
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close categories" : "Open categories";
  });
  nav.querySelector(".dcm-search").addEventListener("input", event => {
    const query = event.target.value.trim().toLocaleLowerCase();
    let any = false;
    allGroups.forEach(group => {
      let matches = 0;
      Array.from(group.section.querySelectorAll("a")).forEach(a => {
        const show = !query || (group.label + " " + a.textContent + " " + a.href).toLocaleLowerCase().includes(query);
        a.hidden = !show;
        if (show) matches++;
      });
      group.section.hidden = matches === 0;
      if (matches) any = true;
    });
    Array.from(folderLinks.querySelectorAll("a")).forEach(a => {
      const show = !query || a.textContent.toLocaleLowerCase().includes(query) || a.href.toLocaleLowerCase().includes(query);
      a.hidden = !show;
      if (show) any = true;
    });
    panel.hidden = !query && panel.hidden;
    if (query) {
      panel.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      toggle.textContent = "Close categories";
    }
    nav.dataset.searchResults = any ? "found" : "empty";
  });
  root.insertAdjacentElement("afterend", nav);
})();