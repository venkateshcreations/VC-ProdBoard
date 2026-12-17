const SHOWCASE_DATA = {
  overview: {
    title: 'Executive Overview Dashboard',
    desc: 'Live SQLite KPIs, feature status distribution, customer sentiment charts, RICE-ranked top priorities, and recent activity feed.',
    img: 'assets/screenshots/01-overview.png',
    route: 'VC-ProdBoard — Overview Dashboard'
  },
  backlog: {
    title: 'Features & Backlog (7 Views + 11-Tab Detail Drawer)',
    desc: 'Manage hierarchies from Product to Subfeature & Task with bulk actions, saved views, RICE/ICE scoring, and full traceability.',
    img: 'assets/screenshots/02-backlog.png',
    route: 'VC-ProdBoard — Features & Backlog'
  },
  roadmaps: {
    title: 'Interactive Timeline, Now-Next-Later & Kanban Roadmaps',
    desc: 'Zoom by Month, Quarter, or Year, group by Initiative or Objective, drag-and-drop priorities, and export stakeholder PDFs.',
    img: 'assets/screenshots/03-roadmaps.png',
    route: 'VC-ProdBoard — Roadmaps'
  },
  prioritization: {
    title: 'RICE, Weighted Scoring & 2x2 Prioritization Matrix',
    desc: 'Interactive scatter quadrant analysis, custom weighted scoring models, and deterministic local prioritization assistance.',
    img: 'assets/screenshots/04-prioritization.png',
    route: 'VC-ProdBoard — Prioritization Matrix'
  },
  insights: {
    title: 'Customer Insights Inbox & Smart Linking',
    desc: 'Highlight feedback to extract insights, auto-suggest related features locally, and trace Customer → Insight → Opportunity → Feature.',
    img: 'assets/screenshots/05-insights.png',
    route: 'VC-ProdBoard — Insights'
  },
  analytics: {
    title: 'Real-Time Local Reports & Analytics Engine',
    desc: 'Executive, Customer Insights, Prioritization, Delivery, and Strategic reports with CSV, PDF, and Print exports.',
    img: 'assets/screenshots/06-analytics.png',
    route: 'VC-ProdBoard — Reports & Analytics'
  },
  network: {
    title: 'LAN / Intranet Multi-User Host & Client Dashboard',
    desc: 'Host a central encrypted HTTPS/WSS server on your office LAN, authenticate team members, and sync changes in real time.',
    img: 'assets/screenshots/07-network.png',
    route: 'VC-ProdBoard — LAN / Network'
  },
  dark: {
    title: 'Native Light & Dark Themes',
    desc: 'Switch seamlessly between crisp Light Mode and low-glare Dark Mode via the toolbar or Ctrl+Shift+T.',
    img: 'assets/screenshots/08-overview-dark.png',
    route: 'VC-ProdBoard — Dark Theme'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab-btn');
  const mainImg = document.getElementById('showcase-img');
  const titleEl = document.getElementById('showcase-title');
  const descEl = document.getElementById('showcase-desc');
  const routeEl = document.getElementById('showcase-route');

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-tab');
      const item = SHOWCASE_DATA[key];
      if (!item) return;
      tabs.forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');
      mainImg.src = item.img;
      mainImg.alt = item.title;
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
      routeEl.textContent = item.route;
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbClose = document.getElementById('lightbox-close');

  document.querySelectorAll('[data-zoomable]').forEach((img) => {
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lbTitle.textContent = img.alt || 'VC-ProdBoard Screenshot';
      lightbox.classList.add('open');
    });
  });

  const closeLb = () => lightbox.classList.remove('open');
  lbClose.addEventListener('click', closeLb);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLb();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLb();
  });
});
