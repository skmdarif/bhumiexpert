// BhumiDesk Expert v5.0.6 (PC Chromium Only) — Live News, Notices, Leave Schedule & Feature Updates

window.BHUMI_SITE_META = {
  version: "5.0.6 (PC Chromium)",
  lastUpdated: "02 Jan 2027",
  // YouTube channel / tutorial URL
  youtubeUrl: "https://www.youtube.com/@eBhumi",
  youtubeLabel: "YouTube (@eBhumi)",
  telegramUrl: "https://t.me/BhumiSetu_bot",
  telegramHandle: "@BhumiSetu_bot",
  telegramSupportUrl: "https://t.me/BhumiExpertSupport",
  telegramSupportHandle: "@BhumiExpertSupport",
  telegramOrderUrl: "https://t.me/BhumiDeskExpert",
  telegramOrderHandle: "@BhumiDeskExpert",
  email: "ebhumi.arif@gmail.com",
  supportHours: "9:00 AM – 2:00 AM IST (সকাল ৯:০০ – রাত ২:০০)",
  // Live support leave status shown on Tab 3 (News & Support)
  leaveStatus: {
    active: false, // set true when on holiday/leave break
    label: "Regular Support Hours",
    message: "Live Telegram support runs daily 9:00 AM – 2:00 AM IST. Always check this tab (*) daily for any holiday breaks or emergency leaves."
  }
};

// Top Urgent Notice Banner (fallback if Worker /app-version has no active live notice)
window.BHUMI_NOTICE_BANNER = {
  active: true,
  level: "warn",
  badge: "DAILY CHECK *",
  title: "Important: Check 'News & Support' Tab Daily for Support Leaves & Portal Updates",
  message:
    "Please read 'Before Buy' carefully before ordering. Live support holiday breaks, server status, and offline Plot/Khatian updates are posted daily in the 'News & Support' tab.",
  date: "02 Jan 2027"
};

// News, Holiday Breaks, Leave Notices & Feature Updates (newest first)
// Supported tags: LEAVE | UPDATE | MAJOR | FEATURE | FIX | NOTICE
window.BHUMI_UPDATES = [
  {
    date: "01 Jan 2027",
    tag: "LEAVE",
    version: "Support Notice",
    title: "New Year Holiday Notice — Docs, Downloads & Telegram Support Leave",
    summary:
      "BhumiDesk docs, downloads, and Telegram JSON support were closed for the rest of Jan 1 for New Year leave. Existing users continued using their tools normally.",
    highlights: [
      "Existing active license holders can continue using BhumiDesk Expert normally during holiday breaks",
      "Docs, downloads, and live Telegram support reopen at 9:30 AM IST the next working day",
      "Check this tab (*) every day before requesting offline JSON or purchasing a new license"
    ]
  },
  {
    date: "31 Dec 2026",
    tag: "MAJOR",
    version: "v5.0.6",
    title: "Offline Plot & Khatian Print + Telegram JSON Request (Premium Key Only)",
    summary:
      "Added Premium-Key-only Offline Plot & Khatian Print support right beside the Print button so users can print records cleanly from JSON files during portal slowdowns.",
    highlights: [
      "Offline Plot & Khatian JSON print unlocked strictly for active BDEX3 license keys (not available in 1-Hour Free Trial)",
      "Includes direct Telegram request (@BhumiExpertSupport) with District, Block, Mouza / JL details (minimum 30 min wait for JSON file)",
      "Offline Plot & Khatian search quota: 6 total searches included (mixed Khatian & Plot); extra searches are ₹8 per record (depends totally on BanglarBhumi portal uptime; may be unavailable during portal downtime or maintenance)",
      "Updated release version across all extension modules from v5.0.5 to v5.0.6"
    ]
  },
  {
    date: "30 Dec 2026",
    tag: "MAJOR",
    version: "v5.0.4",
    title: "DRSR / e-Nathikaran Suite, Silent OCR, Official A4 Print, OTP Fix & Live Per-District Land Types",
    summary:
      "Major stability and redesign release fixing BanglarBhumi OTP requests, dynamic per-district mutation land codes, silent background DRSR OCR, official A4 Market Value printing, 2-way Telegram replies, and built-in updater.exe support.",
    highlights: [
      "BanglarBhumi OTP Fix: Removed active HEAD probes to loginOTPGenerationAction.action and switched Home.action health checks to credentials: 'omit' to prevent session interference and 'Unable to send OTP' errors",
      "Dynamic Per-District Land Types (All 23 WB Districts): Automatically fetches exact district-specific lstLandCode codes & Bengali names live from BanglarBhumi with 7-day offline cache whenever District is saved or changed",
      "DRSR / e-Nathikaran Module Rebrand: Renamed WbReg tabs, toggles, shortcuts, and disclaimers to DRSR / e-Nathikaran and updated Open Portal links to the new https://igr.wb.gov.in portal",
      "DRSR Auto-CAPTCHA Fix (cord_login.aspx & CImage.aspx): Added txtSecurityCode / VerifyCode input matching plus CImage.aspx fallback image detection across all legacy DRSR forms",
      "100% Silent Background OCR: Removed the visible floating OCR popup box so bundled Tesseract OCR solves and auto-fills CAPTCHAs quietly offscreen with zero UI clutter",
      "Redesigned Official A4 Market Value Print: New 3-column print-optimized letterhead using official Government of West Bengal Emblem + Directorate title + Nextgen e-নথিকরণ logo from igr.wb.gov.in",
      "Reconstructed Land Record Cards: Replaced the cramped 16-column (6% width) ASP.NET table with clean 4-column A4 cards (with green/amber Mutability status badges) so Bengali & English text never breaks or shrinks",
      "2-Way Telegram Support Relay Upgrade: Full BDX-XXXXXXXX device ID support, BD-FB- ticket matching, and direct Telegram DM replies even without a Device ID",
      "New 'License & Update' Tab + Live Notices: Check for updates inside the popup, receive live notices, and download updater.exe (signed CN=BhumiExpert) only when a newer version is available"
    ]
  },
  {
    date: "28 Dec 2026",
    tag: "FEATURE",
    version: "v5.0.3",
    title: "Live Chatbot Status (Server Speed + 30-Min OTP Gateway Monitor) & New BDEX3 License",
    summary:
      "Upgraded solely for PC Chromium (Chrome & Edge) with ECDSA licensing, live calendar expiry sync, and real-time BanglarBhumi chatbot telemetry.",
    highlights: [
      "Includes 1-Hour Free Trial (single-use per PC/profile with clock-tamper & hardware lock) before purchasing PRO ₹99/Wk or ₹199/Mo",
      "Live Chatbot Dock on BanglarBhumi: Real-time Server Speed card + 30-Min OTP Gateway Success Rate (%) right below it",
      "2-Way Telegram Live Support Chatbot (9:00 AM – 2:00 AM) via @BhumiSetu_bot with 'Other' ticket category & in-browser support replies for active BDEX3 license holders",
      "New ECDSA P-256 License Engine (BDEX3-... keys & BDO3-... Cloud Calendar Date Sync)"
    ]
  },
  {
    date: "25 Dec 2026",
    tag: "FEATURE",
    version: "v5.0.0",
    title: "All-West Bengal Offline Bulk Mutation + 2026/2027 Case Year Selector",
    summary:
      "Major upgrade covering every District, Block, Registry Office, and Mouza across West Bengal offline with clean separated Excel dropdowns.",
    highlights: [
      "Embedded 23 Districts, 349 Blocks, 258 ROs & 43,071 Mouzas offline inside Excel Bulk importer",
      "Added live Case Year [2026 / 2027] checkbox selector on Mutation, Conversion & Warish Status pages",
      "Separated Excel Lists columns with clean spacing so no dropdown ranges overlap"
    ]
  },
  {
    date: "20 Dec 2026",
    tag: "FIX",
    version: "v5.0.2",
    title: "BanglarBhumi Live Login & SMS OTP Fix",
    summary:
      "Resolved browser login & OTP rejection errors caused by portal Clear-Site-Data headers and form encoding behavior.",
    highlights: [
      "Strips conflicting Clear-Site-Data headers cleanly for active licensed sessions",
      "Converts portal login/OTP POST requests cleanly to multipart/form-data",
      "Also includes WBReg Deed OCR & Market Value A4 Printing for Desktop Chromium"
    ]
  }
];
