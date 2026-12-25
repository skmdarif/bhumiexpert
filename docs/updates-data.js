// Edit ONLY this file on GitHub (click the pencil icon) to post live News, Notices & Feature Updates!
// Save & commit changes — your About Us & Updates page will reflect them automatically.

window.BHUMI_SITE_META = {
  version: "5.0.2",
  lastUpdated: "26 Dec 2026",
  telegramUrl: "https://t.me/BhumiDeskExpert",
  telegramHandle: "@BhumiDeskExpert",
  email: "ebhumi.arif@gmail.com"
};

// Top Urgent Notice Banner (set active: false to hide banner)
window.BHUMI_NOTICE_BANNER = {
  active: true,
  level: "warn", // "info" (blue), "warn" (amber), "ok" (green), "alert" (red)
  badge: "PORTAL NOTICE",
  title: "BanglarBhumi Server Maintenance / Login Notice",
  message:
    "If banglarbhumi.gov.in is temporarily down or showing server errors, use the Offline All-WB Bulk Mutation Excel Template to prepare applications offline — all 23 Districts, 349 Blocks, 258 ROs & 43,071 Mouzas work 100% offline.",
  date: "25 Dec 2026"
};

// News & Feature Updates (keep newest at the top)
window.BHUMI_UPDATES = [
  {
    date: "25 Dec 2026",
    tag: "FEATURE", // "FEATURE" | "FIX" | "NEWS" | "NOTICE"
    version: "v5.0.0",
    title: "All-West Bengal Offline Bulk Mutation + 2026/2027 Case Year Selector",
    summary:
      "Major upgrade covering every District, Block, Registry Office, and Mouza across West Bengal offline with clean separated Excel dropdowns.",
    highlights: [
      "Embedded 23 Districts, 349 Blocks, 258 ROs & 43,071 Mouzas offline inside Excel Bulk importer",
      "Added live Case Year [2026 / 2027] checkbox selector on Mutation, Conversion & Warish Status pages",
      "Separated Excel Lists columns with clean spacing so no dropdown ranges overlap",
      "Built separate Final builds for PC Chromium, PC Firefox & Android Edge Canary (CRX3)"
    ]
  },
  {
    date: "20 Dec 2026",
    tag: "FIX",
    version: "v5.0.0",
    title: "BanglarBhumi Live Login & SMS OTP Fix",
    summary:
      "Resolved browser login & OTP rejection errors caused by portal Clear-Site-Data headers and form encoding behavior.",
    highlights: [
      "Strips conflicting Clear-Site-Data headers cleanly for active licensed sessions",
      "Converts portal login/OTP POST requests cleanly to multipart/form-data",
      "Works across Desktop Chrome/Edge, Desktop Firefox & Android Edge Canary"
    ]
  },
  {
    date: "13 Dec 2026",
    tag: "FEATURE",
    version: "v5.0.0",
    title: "Excel Bulk Mutation Importer + WBReg Deed OCR & Auto-Fill",
    summary:
      "Fill hundreds of Mutation applications from a single offline Excel workbook with multi-seller support and automatic Tab switching.",
    highlights: [
      "1-Click Template Generator (.xlsx) + Queue persistence across Portal Logout/Login",
      "Dedicated Add Sellers Only button with confirmation wait toggle",
      "WBReg Deed OCR, Cross-Profile Transferor/Applicant Copy-Paste & A4 Print Engine"
    ]
  }
];
