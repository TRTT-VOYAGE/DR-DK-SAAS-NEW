/* DR-DK supplemental navigation: nested SaaS pages and every repository folder. */
(() => {
  "use strict";
  if (typeof document === "undefined" || document.getElementById("drdk-folder-navigation")) return;
  const pages = [
    ["AI Channel Adapter","ai_channel_adapter.html"],["AI Content Engine","ai_content_engine.html"],
    ["AI Context Chunker","ai_context_chunker.html"],["AI Cost Estimator","ai_cost_estimator.html"],
    ["AI Fact Verifier","ai_fact_verifier.html"],["AI JSON Formatter","ai_json_formatter.html"],
    ["AI Meeting Summarizer","ai_meeting_summarizer.html"],["AI Prompt Studio","ai_prompt_studio.html"],
    ["AI ROI Calculator","ai_roi_calculator.html"],["Bangladesh Cafe Bill SaaS","bd_cafe_bill_saas.html"],
    ["Case Study Builder","case_study_builder.html"],["Demo Proposal Builder","demo_proposal_builder.html"],
    ["Lead Outreach Tracker","lead_outreach_tracker.html"],["Offer Page Builder","offer_page_builder.html"],
    ["Quote & Invoice Tool","quote_invoice_tool.html"],["Scope Checklist Builder","scope_checklist_builder.html"],
    ["SEO Snippet Builder","seo_snippet_builder.html"],["Social Hook Studio","social_hook_studio.html"],
    ["Sovereign AI OS","sovereign_ai_os.html"],["Travel Budget Planner","travel_budget_planner.html"],
    ["SaaS MVP Index","index.html"]
  ];
  const folders = [
    [".github","Governance and workflow configuration"],["docs","Project documentation"],
    ["navigation","Navigation data and scripts"],["saas","500 Tools Command Center"],
    ["saas_mvp","Standalone SaaS MVP applications"],["scripts","Automation and audit scripts"],
    ["tests","Automated validation and regression tests"]
  ];
  const base = "https://github.com/TRTT-VOYAGE/DR-DK-SAAS-NEW/tree/main/";
  const nav = document.createElement("nav");
  nav.id = "drdk-folder-navigation";
  nav.setAttribute("aria-label","SaaS MVP pages and repository folders");
  const style = document.createElement("style");
  style.textContent = `
    #drdk-folder-navigation{margin:18px auto 28px;padding:16px;border:1px solid #d6a542;border-radius:14px;background:#171d39;color:#fff}
    #drdk-folder-navigation *{box-sizing:border-box}
    #drdk-folder-navigation .dfn-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
    #drdk-folder-navigation h2{margin:0;color:#ffd700;font-size:1.15rem}
    #drdk-folder-navigation button{border:1px solid #d6a542;border-radius:8px;padding:8px 12px;background:#252d50;color:#fff;font:inherit;cursor:pointer}
    #drdk-folder-navigation .dfn-panel{padding-top:14px}
    #drdk-folder-navigation .dfn-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
    #drdk-folder-navigation section{min-width:0;border-top:2px solid #d6a542;padding:10px;background:#ffffff08;border-radius:8px}
    #drdk-folder-navigation h3{margin:0 0 8px;color:#e98baf;font-size:.95rem}
    #drdk-folder-navigation a{display:block;padding:6px 7px;border-radius:6px;color:#f6e8c2;text-decoration:none;overflow-wrap:anywhere}
    #drdk-folder-navigation a:hover,#drdk-folder-navigation a:focus-visible{outline:2px solid #67e8f9;background:#ffffff12}
    #drdk-folder-navigation .dfn-folders{display:flex;flex-wrap:wrap;gap:7px}
    #drdk-folder-navigation .dfn-folders a{border:1px solid #806b3c}
    #drdk-folder-navigation [hidden]{display:none!important}
    @media(max-width:760px){#drdk-folder-navigation .dfn-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:480px){#drdk-folder-navigation .dfn-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);
  const head=document.createElement("div");head.className="dfn-head";
  const title=document.createElement("h2");title.textContent="👑💎 SaaS MVP & Repository Folders";
  const toggle=document.createElement("button");toggle.type="button";toggle.textContent="Open pages and folders";toggle.setAttribute("aria-expanded","false");
  const panel=document.createElement("div");panel.className="dfn-panel";panel.hidden=true;
  const grid=document.createElement("div");grid.className="dfn-grid";
  const pagesSection=document.createElement("section");const pagesTitle=document.createElement("h3");pagesTitle.textContent="SaaS MVP applications";
  pagesSection.appendChild(pagesTitle);
  pages.forEach(([label,path])=>{const a=document.createElement("a");a.href="saas_mvp/"+path;a.textContent=label;pagesSection.appendChild(a)});
  const toolsSection=document.createElement("section");const toolsTitle=document.createElement("h3");toolsTitle.textContent="500 Tools";
  toolsSection.appendChild(toolsTitle);
  [["500 Tools Command Center","saas/500-tools-command-center.html"],["500 Tools Catalogue","500-TOOLS-LIST.md"],["Tools Catalogue","TOOLS-CATALOG.md"]].forEach(([label,path])=>{const a=document.createElement("a");a.href=path;a.textContent=label;toolsSection.appendChild(a)});
  grid.append(pagesSection,toolsSection);
  const folderSection=document.createElement("section");const folderTitle=document.createElement("h3");folderTitle.textContent="Repository folders";
  const folderLinks=document.createElement("div");folderLinks.className="dfn-folders";
  folders.forEach(([name,description])=>{const a=document.createElement("a");a.href=base+name;a.textContent=name+" ↗";a.title=description;a.target="_blank";a.rel="noopener noreferrer";folderLinks.appendChild(a)});
  folderSection.append(folderTitle,folderLinks);panel.append(grid,folderSection);head.append(title,toggle);nav.append(head,panel);
  toggle.addEventListener("click",()=>{const open=panel.hidden;panel.hidden=!open;toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"Close pages and folders":"Open pages and folders"});
  const main=document.querySelector("main");if(main)main.appendChild(nav);
})();