// ─────────────── Shared layout, nav, theme, mock data ───────────────
const NAV = [
  { href: "index.html",     label: "Overview",   icon: "home" },
  { href: "dashboard.html", label: "Dashboard",  icon: "grid" },
  { href: "complaints.html",label: "Complaints", icon: "inbox" },
  { href: "detail.html",    label: "Triage",     icon: "file" },
  { href: "assistant.html", label: "Assistant",  icon: "chat" },
  { href: "analytics.html", label: "Analytics",  icon: "chart" },
  { href: "settings.html",  label: "Settings",   icon: "cog" },
];

const ICONS = {
  home:  '<path d="M3 11l9-8 9 8M5 10v10h4v-6h6v6h4V10"/>',
  grid:  '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/>',
  file:  '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  chat:  '<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 5-7"/>',
  cog:   '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z"/>',
};

function icon(name, size = 16) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0">${ICONS[name] || ""}</svg>`;
}

function renderShell(active) {
  const sidebarItems = NAV.map(n => `
    <a href="${n.href}" class="nav-item ${active === n.href ? "active" : ""}">
      ${icon(n.icon)}<span>${n.label}</span>
    </a>`).join("");

  document.body.insertAdjacentHTML("afterbegin", `
    <div class="aurora">
      <div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
    </div>
    <aside class="sidebar">
      <div class="brand">
        <div class="logo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M12 2L4 6v6c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V6l-8-4z"/></svg>
        </div>
        <div>
          <div class="brand-title">SCORES<span>.ai</span></div>
          <div class="brand-sub">SEBI Triage PoC</div>
        </div>
      </div>
      <nav class="nav">${sidebarItems}</nav>
      <div class="upgrade-card">
        <div class="text-xs font-medium">PoC Build v0.4</div>
        <div class="text-[11px] opacity-60 mt-1">Static demo · mocked data</div>
        <div class="flex items-center gap-1.5 mt-2 text-[11px] text-emerald-300">
          <span class="dot"></span> Models online
        </div>
      </div>
    </aside>

    <header class="topbar">
      <button class="menu-btn" id="menuBtn">${icon("grid", 18)}</button>
      <div class="search">
        <svg width="16" height="16" style="opacity:.55;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <input placeholder="Search complaints, IDs, intermediaries…" />
        <kbd>⌘K</kbd>
      </div>
      <div class="topbar-actions">
        <button class="icon-btn" title="Notifications">
          <svg width="16" height="16" style="flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
          <span class="badge"></span>
        </button>
        <button class="icon-btn" id="themeBtn" title="Toggle theme">
          <svg width="16" height="16" style="flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
        </button>
        <div class="avatar">SI</div>
      </div>
    </header>
  `);

  document.getElementById("themeBtn").onclick = () => {
    document.documentElement.classList.toggle("light");
    localStorage.setItem("scores-theme", document.documentElement.classList.contains("light") ? "light" : "dark");
  };
  if (localStorage.getItem("scores-theme") === "light") document.documentElement.classList.add("light");

  document.getElementById("menuBtn").onclick = () => document.body.classList.toggle("sidebar-open");
}

// ─────────────── Mock data ───────────────
const COMPLAINTS = [
  { id: "SCR-24-019283", subj: "Unauthorised trades in F&O segment", body: "Multiple options trades were executed in my account on 12 Apr without my consent. Loss of ₹2.1L. Broker has not responded to my emails for 5 days.", from: "Rakesh Patel · Ahmedabad", time: "12 min ago", category: "Unauthorised Trading", priority: "High", routedTo: "Stock Broker Cell", confidence: 0.94, status: "New" },
  { id: "SCR-24-019281", subj: "Mutual fund redemption delay (8 days)", body: "Submitted redemption request on 4 Apr for HDFC Flexi Cap. Amount has not been credited despite T+3 SLA.", from: "Anita Menon · Kochi", time: "32 min ago", category: "MF Redemption Delay", priority: "Medium", routedTo: "AMC Helpdesk", confidence: 0.91, status: "In Review" },
  { id: "SCR-24-019277", subj: "IPO refund not received", body: "Applied for ABC Ltd IPO via UPI. Bid was unsuccessful but blocked amount of ₹98,000 not yet released after 7 working days.", from: "Vikram Singh · Jaipur", time: "1 hr ago", category: "IPO / ASBA", priority: "Medium", routedTo: "Registrar (RTA)", confidence: 0.97, status: "Routed" },
  { id: "SCR-24-019270", subj: "DP charged extra annual maintenance", body: "My depository participant has debited ₹750 + GST as AMC although I qualify under BSDA threshold. Refund requested twice ignored.", from: "Sneha Iyer · Pune", time: "2 hr ago", category: "Depository AMC", priority: "Low", routedTo: "DP Grievance Cell", confidence: 0.88, status: "Resolved" },
  { id: "SCR-24-019265", subj: "Misleading research call on Telegram", body: "Unregistered analyst is sharing buy/sell calls in a paid Telegram group claiming SEBI registration. Request investigation.", from: "Anonymous", time: "3 hr ago", category: "Unregistered Advisor", priority: "High", routedTo: "Investigation Dept", confidence: 0.86, status: "New" },
  { id: "SCR-24-019260", subj: "Wrong dividend credited", body: "Dividend declared at ₹4/share for 500 shares but only ₹1,200 credited instead of ₹2,000.", from: "Mohan Das · Chennai", time: "5 hr ago", category: "Corporate Action", priority: "Medium", routedTo: "Registrar (RTA)", confidence: 0.92, status: "In Review" },
  { id: "SCR-24-019255", subj: "Demat account freeze without notice", body: "Account suddenly frozen citing KYC. PAN-Aadhaar already linked and re-KYC done in Jan 2024.", from: "Priya Sharma · Delhi", time: "6 hr ago", category: "KYC / Account", priority: "High", routedTo: "DP Grievance Cell", confidence: 0.90, status: "New" },
  { id: "SCR-24-019249", subj: "Margin penalty wrongly levied", body: "Penalty of ₹4,500 levied claiming short margin. Ledger shows sufficient balance throughout the day.", from: "Karan Mehta · Mumbai", time: "8 hr ago", category: "Margin / Penalty", priority: "Medium", routedTo: "Stock Broker Cell", confidence: 0.89, status: "In Review" },
];

const CATEGORIES = [
  { name: "Unauthorised Trading", count: 142, color: "#f43f5e" },
  { name: "MF Redemption Delay",  count: 98,  color: "#a855f7" },
  { name: "IPO / ASBA",           count: 76,  color: "#22d3ee" },
  { name: "Depository AMC",       count: 54,  color: "#34d399" },
  { name: "Unregistered Advisor", count: 47,  color: "#fbbf24" },
  { name: "KYC / Account",        count: 39,  color: "#60a5fa" },
];

const ROUTES = [
  { name: "Stock Broker Cell",   load: 38 },
  { name: "AMC Helpdesk",        load: 24 },
  { name: "Registrar (RTA)",     load: 18 },
  { name: "DP Grievance Cell",   load: 12 },
  { name: "Investigation Dept",  load: 8  },
];

window.SCORES = { renderShell, icon, COMPLAINTS, CATEGORIES, ROUTES };
