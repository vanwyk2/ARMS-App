import { useState } from "react";

// ─── STYLES ───────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --ink:#0d1117; --ink2:#161b22; --ink3:#21262d; --border:#30363d; --muted:#484f58;
    --text:#c9d1d9; --text2:#8b949e; --gold:#d4a017; --gold2:#f0c040; --red:#f85149;
    --green:#3fb950; --blue:#58a6ff; --purple:#a371f7; --orange:#ffa657;
  }
  body{background:var(--ink);color:var(--text);font-family:'Inter',sans-serif;font-size:13px;}
  ::-webkit-scrollbar{width:6px;height:6px;}
  ::-webkit-scrollbar-track{background:var(--ink2);}
  ::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px;}
  .arms-root{display:flex;flex-direction:column;height:100vh;overflow:hidden;}
  .topbar{display:flex;align-items:center;justify-content:space-between;padding:0 20px;height:52px;background:var(--ink2);border-bottom:1px solid var(--border);flex-shrink:0;}
  .topbar-logo{display:flex;align-items:center;gap:10px;}
  .logo-badge{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#000;font-family:'Syne',sans-serif;font-weight:800;font-size:15px;padding:4px 10px;border-radius:6px;letter-spacing:2px;}
  .logo-sub{font-family:'Syne',sans-serif;font-size:11px;color:var(--text2);letter-spacing:1px;text-transform:uppercase;}
  .topbar-right{display:flex;align-items:center;gap:12px;}
  .date-chip{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--text2);background:var(--ink3);padding:4px 10px;border-radius:6px;border:1px solid var(--border);}
  .notif-dot{width:8px;height:8px;background:var(--red);border-radius:50%;position:absolute;top:-2px;right:-2px;}
  .icon-btn{position:relative;background:none;border:none;color:var(--text2);cursor:pointer;padding:6px;border-radius:6px;font-size:16px;}
  .icon-btn:hover{background:var(--ink3);color:var(--text);}
  .tab-nav{display:flex;overflow-x:auto;background:var(--ink2);border-bottom:1px solid var(--border);flex-shrink:0;padding:0 16px;gap:2px;}
  .tab-nav::-webkit-scrollbar{height:3px;}
  .tab-btn{display:flex;align-items:center;gap:6px;padding:9px 13px;background:none;border:none;color:var(--text2);cursor:pointer;font-size:11.5px;white-space:nowrap;border-bottom:2px solid transparent;margin-bottom:-1px;transition:all .15s;}
  .tab-btn:hover{color:var(--text);background:var(--ink3);}
  .tab-btn.active{color:var(--gold);border-bottom-color:var(--gold);}
  .content{flex:1;overflow-y:auto;padding:20px;}
  .card{background:var(--ink2);border:1px solid var(--border);border-radius:10px;padding:16px;}
  .card-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:var(--text);margin-bottom:14px;display:flex;align-items:center;gap:8px;}
  .module-tag{font-family:'JetBrains Mono',monospace;font-size:9px;color:var(--gold2);background:rgba(212,160,23,.12);border:1px solid rgba(212,160,23,.3);padding:2px 7px;border-radius:10px;letter-spacing:.5px;}
  .grid-2{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  .grid-3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;}
  .grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;}
  .grid-5{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;}
  .grid-auto{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;}
  .stat-tile{background:var(--ink3);border:1px solid var(--border);border-radius:8px;padding:14px;display:flex;flex-direction:column;gap:6px;}
  .stat-label{font-size:10.5px;color:var(--text2);text-transform:uppercase;letter-spacing:.5px;}
  .stat-value{font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:600;}
  .stat-sub{font-size:11px;color:var(--text2);}
  .stat-pos{color:var(--green);} .stat-neg{color:var(--red);} .stat-neu{color:var(--blue);} .stat-warn{color:var(--orange);}
  .tbl-wrap{overflow-x:auto;border-radius:8px;border:1px solid var(--border);}
  table{width:100%;border-collapse:collapse;font-size:11.5px;}
  thead tr{background:var(--ink3);}
  th{padding:8px 10px;text-align:left;color:var(--text2);font-weight:600;font-size:10.5px;text-transform:uppercase;letter-spacing:.4px;white-space:nowrap;border-bottom:1px solid var(--border);}
  td{padding:7px 10px;border-bottom:1px solid #21262d;color:var(--text);vertical-align:top;}
  tr:last-child td{border-bottom:none;}
  tr:hover td{background:rgba(255,255,255,.02);}
  .suspense-row td{background:rgba(248,81,73,.08)!important;}
  .suspense-tag{background:rgba(248,81,73,.2);color:var(--red);border:1px solid rgba(248,81,73,.4);border-radius:4px;padding:1px 6px;font-size:9px;font-weight:700;margin-left:5px;}
  .badge{display:inline-block;padding:2px 7px;border-radius:4px;font-size:9.5px;font-weight:600;white-space:nowrap;}
  .badge-green{background:rgba(63,185,80,.15);color:var(--green);border:1px solid rgba(63,185,80,.3);}
  .badge-red{background:rgba(248,81,73,.15);color:var(--red);border:1px solid rgba(248,81,73,.3);}
  .badge-blue{background:rgba(88,166,255,.15);color:var(--blue);border:1px solid rgba(88,166,255,.3);}
  .badge-orange{background:rgba(255,166,87,.15);color:var(--orange);border:1px solid rgba(255,166,87,.3);}
  .badge-gold{background:rgba(212,160,23,.15);color:var(--gold2);border:1px solid rgba(212,160,23,.3);}
  .badge-purple{background:rgba(163,113,247,.15);color:var(--purple);border:1px solid rgba(163,113,247,.3);}
  .inp{background:var(--ink3);border:1px solid var(--border);border-radius:6px;color:var(--text);padding:7px 10px;font-size:12px;width:100%;outline:none;transition:border-color .15s;}
  .inp:focus{border-color:var(--gold);}
  .inp::placeholder{color:var(--muted);}
  select.inp{cursor:pointer;}
  .label{font-size:10.5px;color:var(--text2);margin-bottom:4px;text-transform:uppercase;letter-spacing:.4px;}
  .btn{padding:7px 14px;border-radius:6px;border:none;cursor:pointer;font-size:12px;font-weight:500;transition:all .15s;display:inline-flex;align-items:center;gap:6px;}
  .btn-primary{background:var(--gold);color:#000;} .btn-primary:hover{background:var(--gold2);}
  .btn-secondary{background:var(--ink3);color:var(--text);border:1px solid var(--border);} .btn-secondary:hover{border-color:var(--gold);color:var(--gold);}
  .btn-danger{background:rgba(248,81,73,.15);color:var(--red);border:1px solid rgba(248,81,73,.3);} .btn-danger:hover{background:rgba(248,81,73,.25);}
  .btn-success{background:rgba(63,185,80,.15);color:var(--green);border:1px solid rgba(63,185,80,.3);} .btn-success:hover{background:rgba(63,185,80,.25);}
  .btn-sm{padding:4px 9px;font-size:10.5px;}
  .upload-zone{border:2px dashed var(--border);border-radius:8px;padding:22px;text-align:center;cursor:pointer;transition:all .2s;color:var(--text2);}
  .upload-zone:hover{border-color:var(--gold);color:var(--gold);background:rgba(212,160,23,.04);}
  .upload-icon{font-size:26px;margin-bottom:8px;}
  .upload-text{font-size:12px;}
  .section-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;}
  .section-title{font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:var(--text);}
  .section-sub{font-size:11px;color:var(--text2);margin-top:2px;}
  .alert{border-radius:8px;padding:9px 14px;font-size:11.5px;display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;}
  .alert-warn{background:rgba(255,166,87,.1);border:1px solid rgba(255,166,87,.3);color:var(--orange);}
  .alert-danger{background:rgba(248,81,73,.1);border:1px solid rgba(248,81,73,.3);color:var(--red);}
  .alert-success{background:rgba(63,185,80,.1);border:1px solid rgba(63,185,80,.3);color:var(--green);}
  .alert-info{background:rgba(88,166,255,.1);border:1px solid rgba(88,166,255,.3);color:var(--blue);}
  .progress-bar{height:4px;background:var(--ink3);border-radius:2px;overflow:hidden;}
  .progress-fill{height:100%;border-radius:2px;transition:width .3s;}
  .tag{display:inline-block;padding:2px 7px;border-radius:20px;font-size:10px;font-weight:500;background:var(--ink3);border:1px solid var(--border);color:var(--text2);}
  .row{display:flex;gap:14px;align-items:flex-start;}
  .row-center{display:flex;gap:10px;align-items:center;flex-wrap:wrap;}
  .flex-1{flex:1;}
  .mb-8{margin-bottom:8px;} .mb-12{margin-bottom:12px;} .mb-16{margin-bottom:16px;} .mt-12{margin-top:12px;}
  .text-right{text-align:right;} .text-muted{color:var(--text2);} .text-mono{font-family:'JetBrains Mono',monospace;}
  .text-green{color:var(--green);} .text-red{color:var(--red);} .text-gold{color:var(--gold2);} .text-blue{color:var(--blue);} .text-orange{color:var(--orange);}
  .divider{height:1px;background:var(--border);margin:14px 0;}
  .chip{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:20px;font-size:10.5px;background:var(--ink3);border:1px solid var(--border);}
  .reminder-card{background:var(--ink3);border:1px solid var(--border);border-radius:8px;padding:12px;}
  .reminder-urgent{border-color:rgba(248,81,73,.4);background:rgba(248,81,73,.06);}
  .reminder-soon{border-color:rgba(255,166,87,.4);background:rgba(255,166,87,.06);}
  .nav-card{background:var(--ink3);border:1px solid var(--border);border-radius:10px;padding:14px;cursor:pointer;transition:all .15s;display:flex;flex-direction:column;gap:6px;}
  .nav-card:hover{border-color:var(--gold);transform:translateY(-2px);}
  .nav-card-icon{font-size:22px;}
  .nav-card-label{font-size:12px;font-weight:600;}
  .nav-card-sub{font-size:10px;color:var(--text2);}
  .matrix-wrap{overflow:auto;border-radius:8px;border:1px solid var(--border);max-height:480px;}
  .matrix-table{border-collapse:collapse;font-size:10px;}
  .matrix-table th,.matrix-table td{padding:6px 8px;text-align:center;border:1px solid #21262d;white-space:nowrap;}
  .matrix-table th{background:var(--ink3);color:var(--text2);font-weight:600;position:sticky;top:0;z-index:2;}
  .matrix-table th.rowhead{position:sticky;left:0;z-index:3;background:var(--ink3);text-align:left;}
  .matrix-table td.rowhead{position:sticky;left:0;background:var(--ink2);text-align:left;font-weight:600;color:var(--text);z-index:1;}
  .matrix-table td.diag{background:#0d1117;}
  .day-pill{width:34px;height:34px;border-radius:8px;background:var(--ink3);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono',monospace;font-weight:700;font-size:13px;flex-shrink:0;}
  .day-pill.today{background:var(--gold);color:#000;border-color:var(--gold);}
  .accordion-head{display:flex;align-items:center;justify-content:space-between;cursor:pointer;padding:10px 0;}
  .floor-block{border-left:2px solid var(--border);padding-left:14px;margin-left:4px;margin-bottom:10px;}
</style>`;
// (style tag closed deliberately above to allow raw template literal usage below)

const fmt = (n) => {
  if (n === undefined || n === null) return "—";
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 10000000) return sign + "₹" + (abs / 10000000).toFixed(2) + "Cr";
  if (abs >= 100000) return sign + "₹" + (abs / 100000).toFixed(2) + "L";
  return sign + "₹" + abs.toLocaleString("en-IN");
};
const fmtFull = (n) => {
  if (n === null || n === undefined) return "—";
  const formatted = Math.abs(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return n < 0 ? `(${formatted})` : formatted;
};
const isSuspenseLine = (line) => /unknown|ref no unknown|unidentified/i.test(line);

// ─── DATA ─────────────────────────────────────────────────────────────────
const COMPANIES = ["ATCL", "Atlanta Tele Cable (Roorkee)", "Bestco Cables (Roorkee)", "Valuecon", "Notofire (Noida)", "Satuguru Commerce", "Copper Lite (Roorkee)", "MJ Trading Co.", "NCCEI", "Advenza Enterprises"];

const BANK_ROWS = [
  { no: 1, authority: "ATCPL-XX91525 HDFC (CA)", company: "ATCL", note: "MIN BAL - 1L (Mon)", current: 4661439.54, previous: 4681666.63,
    debit: ["UPI - Indian Railway Caterer - 5K","UPI - Driver Advance - Haridwar Trip - 2K","ATC ICICI - 50L","VCON ICICI - 40L","ICEGATE Customs Duty - 54.74L","RDSO Inspection Fee - Equus Quad Cable - 1.46L","RDSO Inspection Fee - Jai Jalram - 57K","Cash Withdrawal - Factory Expense - 20K","UPI - Travel Booking - Site Visit - 2.2K","UPI - Society Maintenance - 50K","UPI - UNKNOWN PARTY - REF 88213 - 18K","Wire House India - 8.30L","Sumer Chand & Sons - 37.3K","Gulati Traders - 92K","Salary Incentive - O. Sharma - 10K"],
    credit: ["ATC ICICI - 13L","ATC ICICI - 21L","ATC ICICI - 20L","UPI - Amazon Refund - Device Return - 12.4K","ATCL HDFC 4761 - 40L","ATCL HDFC 4761 - 50L","ATCL HDFC 4761 - 70L"] },
  { no: 2, authority: "ATCL-XX44761 HDFC (CC)", company: "ATCL", note: "CC Limit 14.20Cr (Used 12.5Cr) - Int 7.75%", current: 16825658.50, previous: 33481387.50,
    debit: ["Interest Debited till 31-05-2026 - 6.55L","ATCL HDFC 1525 - 70L","ATCL HDFC 1525 - 50L","ATCL HDFC 1525 - 40L"], credit: [] },
  { no: 3, authority: "OXYZO Financial Service (CC)", company: "Bestco Cables (Roorkee)", note: "Limit 2.50Cr (Used 1.98Cr) - Int 13.50%", current: 9664010.00, previous: 9664010.00, debit: [], credit: [] },
  { no: 4, authority: "BESTCO-XX8572 HDFC (CC)", company: "Bestco Cables (Roorkee)", note: "MIN BAL - 1L (Qtrly) · IDFC LAP O/S 5.92Cr", current: 333067.71, previous: 334871.71, debit: ["Aggarwal Electrical & Hardware - 1.8K"], credit: [] },
  { no: 5, authority: "NOTO-XX2996 ICICI (CA)", company: "Notofire (Noida)", note: "OD Limit 67.50L (Used 53.38L)", current: 1411527.03, previous: 1139670.03,
    debit: ["ATC ICICI - 4L","UPI - Nil Balance Certificate Fee - 1.5K","Print World - 3.6K","Shreeram Installer - 89K","Sales Incentive - Narendra Babu - 10K","Grover Engineering - 23K"], credit: ["VCON ICICI - 8L"] },
  { no: 6, authority: "NOTO-XX5161 HDFC UK Limit (CA)", company: "Notofire (Noida)", note: "UK Limit 2.40Cr (Used 2.31Cr) - Int 7.75%", current: 876972.92, previous: 816335.92,
    debit: ["Interest Debited till 31-05-2026 - 1.3L"], credit: ["Fire Safety & Control - 1.91L"] },
  { no: 7, authority: "NOTO-XX0950 CA HDFC DL", company: "Notofire (Noida)", note: "MIN BAL - 50K (Qtrly)", current: 473220.75, previous: 372552.75,
    debit: ["UPI - Raban Raori - Ref JJ MAM - 20K","UPI - Dipak Rangnath - Truck Unloading - 4K","UPI - Sandeep Freight - 14K","UPI - Society Maintenance - 5K","UPI - Office Expense - Sumit Kumar Sharma - 0.8K","UPI - Auto Cab - Innova Fuel - 4K"], credit: ["Vision Electronics - 1.5L"] },
  { no: 8, authority: "VCON-XX3113 ICICI (CA)", company: "Valuecon", note: "MIN BAL - 0 (Qtrly)", current: 136620.57, previous: 127643.51,
    debit: ["Thermocable GBP - Inv No 23361 - 41.89K","Bank Charges - Thermocable Payment - 1.9K"], credit: ["VCON HDFC - 10L","ATCL HDFC 1525 - 40L"] },
  { no: 9, authority: "VCON-XX5234 HDFC UK Limit (Mon)", company: "Valuecon", note: "UK Limit 4Cr (Used 3.84Cr) - Int 7.75%", current: 1588394.16, previous: 1588394.16,
    debit: ["Interest Debited till 31-05-2026 - 2.14L","Penal Charges - 50K"], credit: ["VCON ICICI - 10K"] },
  { no: 10, authority: "COPPERLITE-XX0821 ICICI (CA)", company: "Copper Lite (Roorkee)", note: "MIN BAL - 1L (Qtrly)", current: 487866.05, previous: 487866.05, debit: [], credit: [] },
  { no: 11, authority: "MJ TRADING-XX8404 HDFC (CA)", company: "MJ Trading Co.", note: "MIN BAL - 25K (Qtrly)", current: 42769.79, previous: 42769.79, debit: [], credit: [] },
  { no: 12, authority: "ADVENZA-XX0538 ICICI (CA)", company: "Advenza Enterprises", note: "MIN BAL - 50K (Qtrly)", current: 227768.13, previous: 227768.13, debit: [], credit: [] },
];

const IC_COMPANIES = COMPANIES;
const IC_PAIRS = [
  { a: "ATCL", b: "Atlanta Tele Cable (Roorkee)", aTob: 2224483.00, bToa: -2224483.70 },
  { a: "ATCL", b: "Notofire (Noida)", aTob: 2055242.00, bToa: -2055242.00 },
  { a: "ATCL", b: "MJ Trading Co.", aTob: 150000.00, bToa: null },
  { a: "ATCL", b: "Advenza Enterprises", aTob: 623803.00, bToa: -623803.00 },
  { a: "Atlanta Tele Cable (Roorkee)", b: "Bestco Cables (Roorkee)", aTob: 5650000.00, bToa: null },
  { a: "Atlanta Tele Cable (Roorkee)", b: "Valuecon", aTob: 2200887.00, bToa: -2200887.00 },
  { a: "Atlanta Tele Cable (Roorkee)", b: "Notofire (Noida)", aTob: 1165952.00, bToa: -1165952.00 },
  { a: "Atlanta Tele Cable (Roorkee)", b: "Satuguru Commerce", aTob: -163492.00, bToa: null },
  { a: "Bestco Cables (Roorkee)", b: "Valuecon", aTob: 4960032.00, bToa: -4960032.00 },
  { a: "Bestco Cables (Roorkee)", b: "Notofire (Noida)", aTob: -252383.00, bToa: 252383.00 },
  { a: "Valuecon", b: "Notofire (Noida)", aTob: null, bToa: -1826388.00 },
  { a: "Valuecon", b: "NCCEI", aTob: 389097.00, bToa: -389097.00 },
  { a: "Notofire (Noida)", b: "MJ Trading Co.", aTob: -609348.00, bToa: 609348.00 },
  { a: "Notofire (Noida)", b: "NCCEI", aTob: 500000.00, bToa: -500000.00 },
  { a: "Notofire (Noida)", b: "Advenza Enterprises", aTob: -1445523.00, bToa: 1445523.00 },
  { a: "Satuguru Commerce", b: "MJ Trading Co.", aTob: -232638.00, bToa: 232638.00 },
  { a: "Copper Lite (Roorkee)", b: "Advenza Enterprises", aTob: 622447.00, bToa: -622447.00 },
];

const RECURRING_TASKS = [
  { day: 1, task: "Rent Invoicing", category: "Property" },
  { day: 2, task: "Fund Analysis for EMI", category: "Finance" },
  { day: 4, task: "Fund Initiate for EMI", category: "Finance" },
  { day: 7, task: "GST Data & Return Preparation", category: "Compliance" },
  { day: 7, task: "TDS Challan Payment", category: "Compliance" },
  { day: 10, task: "Salary Payment", category: "Finance" },
  { day: 11, task: "GST Return Filing (GSTR-1)", category: "Compliance" },
  { day: 14, task: "PF & ESI Challan Deposit", category: "Compliance" },
  { day: 20, task: "GSTR-3B Filing", category: "Compliance" },
  { day: 21, task: "Internet & WiFi Bill Payment", category: "Admin" },
  { day: 24, task: "Rental Payment", category: "Property" },
  { day: 26, task: "Inter-Company Review", category: "Finance" },
  { day: 29, task: "Review Fund Position for EMI", category: "Finance" },
];

const EVENT_REMINDERS = [
  { id: 1, title: "Vehicle Insurance Renewal - TN09AB1234", due: "22-06-2026", daysLeft: 4, category: "Finance", channel: ["Email","WhatsApp"] },
  { id: 2, title: "HDFC OD Renewal - ATCPL-XX91525", due: "02-07-2026", daysLeft: 14, category: "Finance", channel: ["Email","In-App"] },
  { id: 3, title: "Arbitration Hearing - Notofire vs ABC Pvt Ltd", due: "10-07-2026", daysLeft: 22, category: "Legal", channel: ["Email","SMS"] },
  { id: 4, title: "Lease Renewal - PQR Logistics (Property A)", due: "30-06-2026", daysLeft: 12, category: "Property", channel: ["WhatsApp","Email"] },
  { id: 5, title: "GST Notice Reply Due - FY 21-22 ITC Mismatch", due: "20-06-2026", daysLeft: 2, category: "Legal", channel: ["Email","SMS","In-App"] },
  { id: 6, title: "Term Loan EMI - HDFC (Alpha)", due: "20-06-2026", daysLeft: 2, category: "Finance", channel: ["WhatsApp"] },
];

const CREDENTIALS_BY_COMPANY = [
  { company: "ATCL", creds: [
    { platform: "GST Login", user: "07AALPA1234B", url: "gst.gov.in" },
    { platform: "E-Way Bill Login", user: "atcl_ewb01", url: "ewaybillgst.gov.in" },
    { platform: "E-Invoice Login", user: "atcl_einv", url: "einvoice1.gst.gov.in" },
    { platform: "Income Tax Login", user: "AALPA1234B", url: "incometax.gov.in" },
    { platform: "PF Login", user: "DLEP0001234", url: "unifiedportal-emp.epfindia.gov.in" },
    { platform: "ESI Login", user: "12000000012345", url: "esic.in" },
    { platform: "Diesel Card", user: "fleet_atcl001", url: "hpcl.com" },
    { platform: "Email Credentials", user: "admin@atcl.in", url: "outlook.office.com" },
  ]},
  { company: "Notofire (Noida)", creds: [
    { platform: "GST Login", user: "09BBNOT5678C", url: "gst.gov.in" },
    { platform: "E-Way Bill Login", url: "ewaybillgst.gov.in", user: "noto_ewb01" },
    { platform: "E-Invoice Login", user: "noto_einv", url: "einvoice1.gst.gov.in" },
    { platform: "Income Tax Login", user: "BBNOT5678C", url: "incometax.gov.in" },
    { platform: "PF Login", user: "DLNT0009876", url: "unifiedportal-emp.epfindia.gov.in" },
    { platform: "ESI Login", user: "13000000054321", url: "esic.in" },
  ]},
];

const LITIGATION_MATTERS = [
  { id: 1, group: "GST Notices", company: "ATCL", type: "ASMT-10 - Scrutiny Notice", particulars: "ITC Mismatch GSTR-2A vs GSTR-3B", period: "FY 2021-22", noticeDate: "15-03-2026", dueDate: "20-06-2026", amount: 850000, officer: "Mr. S.K. Verma, AC (CGST)", origin: "CGST Division, Roorkee", status: "Reply Pending" },
  { id: 2, group: "Income Tax Notices", company: "Bestco Cables (Roorkee)", type: "143(2) - Scrutiny Assessment", particulars: "Disallowance of Expenses", period: "AY 2023-24", noticeDate: "01-02-2026", dueDate: "10-07-2026", amount: 2300000, officer: "Mr. R. Iyer, ITO Ward-3", origin: "Income Tax Office, Noida", status: "Hearing Scheduled" },
  { id: 3, group: "Customs Cases", company: "Valuecon", type: "Customs Duty Dispute", particulars: "Valuation Dispute - Imported Machinery", period: "FY 2024-25", noticeDate: "10-04-2025", dueDate: "15-08-2026", amount: 1450000, officer: "Mr. A. Khanna, Dy. Commissioner", origin: "ICD Tughlakabad", status: "In Progress" },
  { id: 4, group: "Arbitration Cases", company: "Notofire (Noida)", type: "Commercial Arbitration", particulars: "Contract Dispute - ABC Pvt Ltd", period: "2025-26", noticeDate: "05-01-2026", dueDate: "10-07-2026", amount: 4200000, officer: "Sole Arbitrator: Adv. P. Mehta", origin: "Delhi International Arbitration Centre", status: "Hearing Scheduled" },
  { id: 5, group: "Civil Cases", company: "MJ Trading Co.", type: "Recovery Suit", particulars: "Recovery of Outstanding Dues", period: "2024-25", noticeDate: "12-09-2025", dueDate: "25-07-2026", amount: 610000, officer: "Civil Judge, Roorkee", origin: "District Court, Roorkee", status: "In Progress" },
];

const FIXED_ASSETS = [
  { id: 1, code: "ATCL-DL-001", asset: "Toyota Innova Crysta", category: "Vehicle", company: "ATCL", location: "Delhi HQ", dept: "Admin", serial: "MH01AB1234 / Innova-2023", value: 2200000, wdv: 1650000, purchaseDate: "15-04-2023", verified: true },
  { id: 2, code: "BEST-RKE-014", asset: "Cable Extrusion Line", category: "Plant & Machinery", company: "Bestco Cables (Roorkee)", location: "Roorkee Unit-2", dept: "Production", serial: "EXT-2022-RK14", value: 3500000, wdv: 2800000, purchaseDate: "01-07-2022", verified: true },
  { id: 3, code: "NOTO-NDA-008", asset: "AC Unit - 5Ton (x4)", category: "Electrical", company: "Notofire (Noida)", location: "Noida Factory", dept: "Production", serial: "DKN5T-2022-08", value: 480000, wdv: 360000, purchaseDate: "10-11-2022", verified: false },
  { id: 4, code: "ATCL-DL-022", asset: "Dell Server - PowerEdge R740", category: "IT Asset", company: "ATCL", location: "Server Room, Delhi", dept: "IT", serial: "SRV-R740-22", value: 750000, wdv: 562500, purchaseDate: "05-08-2023", verified: false },
];

const EMIS = [
  { id: 1, loan: "HDFC Bank - Term Loan", company: "ATCL", type: "Mortgage", bank: "HDFC Bank", account: "ATCPL-XX91525 HDFC (CA)", emi: 245000, dueDay: "5th", nextDue: "05-07-2026", daysLeft: 17, outstanding: 12500000 },
  { id: 2, loan: "OXYZO - Machinery Loan", company: "Bestco Cables (Roorkee)", type: "Free", bank: "OXYZO Financial Services", account: "OXYZO Financial Service (CC)", emi: 125000, dueDay: "10th", nextDue: "10-07-2026", daysLeft: 22, outstanding: 4200000 },
  { id: 3, loan: "IDFC LAP - Bestco", company: "Bestco Cables (Roorkee)", type: "Mortgage", bank: "IDFC First Bank", account: "BESTCO-XX8572 HDFC (CC)", emi: 88500, dueDay: "3rd", nextDue: "03-07-2026", daysLeft: 15, outstanding: 5920000 },
  { id: 4, loan: "HDFC UK Limit Renewal", company: "Notofire (Noida)", type: "Free", bank: "HDFC Bank", account: "NOTO-XX5161 HDFC UK Limit", emi: 18000, dueDay: "1st", nextDue: "01-07-2026", daysLeft: 13, outstanding: 0 },
];

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: "🏠" },
  { id: "cashflow", label: "Daily Cash Flow", icon: "💹", module: "Module 1" },
  { id: "payverify", label: "Payment Verification", icon: "🔍", module: "Module 2" },
  { id: "master", label: "Master Data", icon: "🗂️", module: "Module 3" },
  { id: "reminders", label: "Monthly Reminders", icon: "🔔", module: "Module 4" },
  { id: "interco", label: "Inter-Company", icon: "🔄", module: "Module 5" },
  { id: "tenant", label: "Tenant MIS", icon: "🏢", module: "Module 6" },
  { id: "backup", label: "Backup & Retention", icon: "💾", module: "Module 7" },
  { id: "credentials", label: "Credentials Vault", icon: "🔑", module: "Module 8" },
  { id: "litigation", label: "Litigation & Notices", icon: "⚖️", module: "Module 9" },
  { id: "documents", label: "Document Mgmt", icon: "📁", module: "Module 10" },
  { id: "assets", label: "Fixed Assets", icon: "🏭", module: "Module 11" },
  { id: "bom", label: "BOM & Production", icon: "⚙️", module: "Module 12" },
  { id: "emi", label: "EMI Scheduler", icon: "📆", module: "Module 13" },
  { id: "roles", label: "Roles & Access", icon: "👥" },
];

// ─── MAIN APP ─────────────────────────────────────────────────────────────
export default function ARMS() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles(prev => [...prev, ...files.map(f => ({ name: f.name, size: f.size, type: f.type }))]);
  };

  const totalCurrent = BANK_ROWS.reduce((a, b) => a + b.current, 0);
  const totalPrevious = BANK_ROWS.reduce((a, b) => a + b.previous, 0);
  const totalDiff = totalCurrent - totalPrevious;

  return (
    <>
      <style>{CSS.replace("</style>", "")}</style>
      <div className="arms-root">
        <div className="topbar">
          <div className="topbar-logo">
            <div className="logo-badge">ARMS</div>
            <div>
              <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 13, color: "var(--text)" }}>Accounts Reporting Management System</div>
              <div className="logo-sub">ERP · MIS · Document Vault · Compliance Tracker</div>
            </div>
          </div>
          <div className="topbar-right">
            <div className="date-chip">📅 As on 01-06-2026</div>
            <button className="icon-btn" title="Notifications">🔔<span className="notif-dot" /></button>
            <button className="icon-btn" title="Backup">💾</button>
            <button className="icon-btn" title="Share">🔗</button>
            <button className="icon-btn" title="Settings">⚙️</button>
          </div>
        </div>

        <div style={{ padding: "6px 20px 0", flexShrink: 0 }}>
          <div className="alert alert-warn" style={{ padding: "7px 14px" }}>
            ⚠️ <strong>GST Notice reply due in 2 days</strong> · HDFC EMI due 20-06-2026 &nbsp;|&nbsp;
            💾 <strong>Backup pending</strong> for May 2026 — please take backup
          </div>
        </div>

        <div className="tab-nav">
          {TABS.map(t => (
            <button key={t.id} className={`tab-btn ${activeTab === t.id ? "active" : ""}`} onClick={() => setActiveTab(t.id)}>
              <span>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>

        <div className="content">
          {activeTab === "dashboard" && <DashboardTab setActiveTab={setActiveTab} totalCurrent={totalCurrent} totalDiff={totalDiff} />}
          {activeTab === "cashflow" && <CashFlowTab handleFileUpload={handleFileUpload} uploadedFiles={uploadedFiles} totalCurrent={totalCurrent} totalPrevious={totalPrevious} totalDiff={totalDiff} />}
          {activeTab === "payverify" && <PaymentVerifyTab handleFileUpload={handleFileUpload} uploadedFiles={uploadedFiles} />}
          {activeTab === "master" && <MasterDataTab />}
          {activeTab === "reminders" && <RemindersTab />}
          {activeTab === "interco" && <InterCompanyTab handleFileUpload={handleFileUpload} />}
          {activeTab === "tenant" && <TenantTab />}
          {activeTab === "backup" && <BackupTab />}
          {activeTab === "credentials" && <CredentialsTab />}
          {activeTab === "litigation" && <LitigationTab />}
          {activeTab === "documents" && <DocumentsTab handleFileUpload={handleFileUpload} />}
          {activeTab === "assets" && <AssetsTab handleFileUpload={handleFileUpload} />}
          {activeTab === "bom" && <BOMTab />}
          {activeTab === "emi" && <EMITab />}
          {activeTab === "roles" && <RolesTab />}
        </div>
      </div>
    </>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────
function DashboardTab({ setActiveTab, totalCurrent, totalDiff }) {
  const pendingTasks = [...EVENT_REMINDERS].sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 5);
  return (
    <div>
      <div className="section-head">
        <div>
          <div className="section-title">Welcome back — Group Overview</div>
          <div className="section-sub">{COMPANIES.length} Companies · {BANK_ROWS.length} Bank Accounts · Consolidated view as on 01-06-2026</div>
        </div>
      </div>
      <div className="grid-4 mb-16">
        <div className="stat-tile">
          <div className="stat-label">Total Bank Balance (All Companies)</div>
          <div className={`stat-value ${totalCurrent >= 0 ? "stat-pos" : "stat-neg"}`}>{fmt(totalCurrent)}</div>
          <div className="stat-sub">Across {BANK_ROWS.length} accounts</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">Total Funds Available</div>
          <div className="stat-value stat-neu">{fmt(totalCurrent + 4500000)}</div>
          <div className="stat-sub">Incl. unused OD/CC limits</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">Movement vs Previous</div>
          <div className={`stat-value ${totalDiff >= 0 ? "stat-pos" : "stat-neg"}`}>{fmt(totalDiff)}</div>
          <div className="stat-sub">Day-on-day difference</div>
        </div>
        <div className="stat-tile">
          <div className="stat-label">Suspense Transactions</div>
          <div className="stat-value stat-neg">{BANK_ROWS.reduce((a, r) => a + r.debit.concat(r.credit).filter(isSuspenseLine).length, 0)}</div>
          <div className="stat-sub">Pending classification</div>
        </div>
      </div>

      <div className="grid-2 mb-16">
        <div className="card">
          <div className="card-title"><span>🔔</span> Tasks Pending — Top Priority</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {pendingTasks.map(t => (
              <div key={t.id} className="row-center" style={{ background: "var(--ink3)", padding: "8px 10px", borderRadius: 6, border: "1px solid var(--border)" }}>
                <span className={`badge ${t.daysLeft <= 3 ? "badge-red" : "badge-orange"}`}>{t.daysLeft}d</span>
                <div className="flex-1" style={{ fontSize: 12 }}>{t.title}</div>
                <span className="tag">{t.category}</span>
              </div>
            ))}
          </div>
          <button className="btn btn-secondary btn-sm mt-12" onClick={() => setActiveTab("reminders")}>View All Reminders →</button>
        </div>
        <div className="card">
          <div className="card-title"><span>📅</span> Upcoming Due Dates</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {RECURRING_TASKS.slice(0, 6).map((t, i) => (
              <div key={i} className="row-center">
                <div className="day-pill">{t.day}</div>
                <div className="flex-1" style={{ fontSize: 12 }}>{t.task}</div>
                <span className="tag">{t.category}</span>
              </div>
            ))}
          </div>
          <button className="btn btn-secondary btn-sm mt-12" onClick={() => setActiveTab("reminders")}>Full Monthly Calendar →</button>
        </div>
      </div>

      <div className="card-title" style={{ marginBottom: 12 }}><span>🧭</span> Quick Access — All Modules</div>
      <div className="grid-auto">
        {TABS.filter(t => t.id !== "dashboard").map(t => (
          <div key={t.id} className="nav-card" onClick={() => setActiveTab(t.id)}>
            <div className="nav-card-icon">{t.icon}</div>
            <div className="nav-card-label">{t.label}</div>
            <div className="nav-card-sub">{t.module || "Utility"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MODULE 1: CASH FLOW ────────────────────────────────────────────────────
function CashFlowTab({ handleFileUpload, uploadedFiles, totalCurrent, totalPrevious, totalDiff }) {
  const [asOnDate, setAsOnDate] = useState("2026-06-01");
  const [periodFrom, setPeriodFrom] = useState("2026-05-28");
  const [periodTo, setPeriodTo] = useState("2026-05-31");

  return (
    <div>
      <div className="section-head">
        <div><span className="module-tag">MODULE 1</span><div className="section-title" style={{ marginTop: 6 }}>Daily Bank Cash Flow Statement</div></div>
      </div>

      <div className="card mb-12">
        <div className="row" style={{ gap: 16, alignItems: "flex-end" }}>
          <div className="flex-1"><div className="label">Bank Balance As On Date</div><input type="date" className="inp" value={asOnDate} onChange={e => setAsOnDate(e.target.value)} /></div>
          <div className="flex-1"><div className="label">Period From</div><input type="date" className="inp" value={periodFrom} onChange={e => setPeriodFrom(e.target.value)} /></div>
          <div className="flex-1"><div className="label">Period To</div><input type="date" className="inp" value={periodTo} onChange={e => setPeriodTo(e.target.value)} /></div>
          <label className="btn btn-primary" style={{ cursor: "pointer", flexShrink: 0 }}>
            📤 Upload Statement (Excel/CSV/PDF/Screenshot)
            <input type="file" accept=".pdf,.xlsx,.csv,image/*" multiple style={{ display: "none" }} onChange={handleFileUpload} />
          </label>
          <button className="btn btn-secondary">📥 Export</button>
        </div>
        {uploadedFiles.length > 0 && <div className="text-muted mt-12" style={{ fontSize: 11 }}>{uploadedFiles.length} file(s) uploaded for processing — bulk upload supported.</div>}
      </div>

      <div className="grid-4 mb-16">
        <div className="stat-tile"><div className="stat-label">Total Current Balance</div><div className={`stat-value ${totalCurrent >= 0 ? "stat-pos" : "stat-neg"}`}>₹{fmtFull(totalCurrent)}</div></div>
        <div className="stat-tile"><div className="stat-label">Total Previous Balance</div><div className="stat-value stat-neu">₹{fmtFull(totalPrevious)}</div></div>
        <div className="stat-tile"><div className="stat-label">Total Difference</div><div className={`stat-value ${totalDiff >= 0 ? "stat-pos" : "stat-neg"}`}>₹{fmtFull(totalDiff)}</div></div>
        <div className="stat-tile"><div className="stat-label">Accounts Tracked</div><div className="stat-value stat-warn">{BANK_ROWS.length} <span style={{ fontSize: 11 }}>across {COMPANIES.length} companies</span></div></div>
      </div>

      {/* MAIN REPLICA TABLE matching uploaded format */}
      <div className="card mb-16">
        <div className="card-title"><span>🏦</span> Bank Balance as on Date — Regular Accounts</div>
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr><th>S.No</th><th>Checking Authority / Bank Name</th><th>Bank Balance</th><th className="text-right">Current Balance</th><th className="text-right">Previous Balance</th><th className="text-right">Difference</th><th>Debit Amount (Fund Outflow)</th><th>Credit Amount (Fund Inflow)</th></tr>
            </thead>
            <tbody>
              {BANK_ROWS.map(r => {
                const diff = r.current - r.previous;
                return (
                  <tr key={r.no}>
                    <td className="text-muted">{r.no}</td>
                    <td><div style={{ fontWeight: 600 }}>{r.authority}</div><div className="text-muted" style={{ fontSize: 10 }}>{r.company}</div><div className="text-muted" style={{ fontSize: 10 }}>{r.note}</div></td>
                    <td className="text-mono" style={{ fontSize: 10 }}>{r.note}</td>
                    <td className="text-right text-mono">{fmtFull(r.current)}</td>
                    <td className="text-right text-mono text-muted">{fmtFull(r.previous)}</td>
                    <td className={`text-right text-mono ${diff < 0 ? "text-red" : diff > 0 ? "text-green" : "text-muted"}`} style={{ fontWeight: 700 }}>{fmtFull(diff)}</td>
                    <td style={{ minWidth: 220 }}>
                      {r.debit.length === 0 ? <span className="text-muted">—</span> : r.debit.map((line, i) => (
                        <div key={i} className="text-red" style={{ fontSize: 10.5, marginBottom: 2 }}>{line}{isSuspenseLine(line) && <span className="suspense-tag">⚠ SUSPENSE</span>}</div>
                      ))}
                    </td>
                    <td style={{ minWidth: 200 }}>
                      {r.credit.length === 0 ? <span className="text-muted">—</span> : r.credit.map((line, i) => (
                        <div key={i} className="text-blue" style={{ fontSize: 10.5, marginBottom: 2 }}>{line}{isSuspenseLine(line) && <span className="suspense-tag">⚠ SUSPENSE</span>}</div>
                      ))}
                    </td>
                  </tr>
                );
              })}
              <tr style={{ background: "var(--ink3)" }}>
                <td colSpan={3} style={{ fontWeight: 700 }}>TOTAL</td>
                <td className="text-right text-mono" style={{ fontWeight: 700 }}>{fmtFull(totalCurrent)}</td>
                <td className="text-right text-mono text-muted" style={{ fontWeight: 700 }}>{fmtFull(totalPrevious)}</td>
                <td className={`text-right text-mono ${totalDiff < 0 ? "text-red" : "text-green"}`} style={{ fontWeight: 700 }}>{fmtFull(totalDiff)}</td>
                <td colSpan={2}></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* DATE WISE / PERIOD WISE */}
      <div className="grid-2">
        <div className="card">
          <div className="card-title"><span>📅</span> Date-Wise Cash Flow</div>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Date</th><th className="text-right">Opening</th><th className="text-right">Inflow</th><th className="text-right">Outflow</th><th className="text-right">Closing</th></tr></thead>
              <tbody>
                <tr><td className="text-mono">31-05-2026</td><td className="text-right text-mono">{fmt(25000000)}</td><td className="text-right text-mono text-green">{fmt(12000000)}</td><td className="text-right text-mono text-red">{fmt(9000000)}</td><td className="text-right text-mono" style={{ fontWeight: 700 }}>{fmt(28000000)}</td></tr>
                <tr><td className="text-mono">30-05-2026</td><td className="text-right text-mono">{fmt(27500000)}</td><td className="text-right text-mono text-green">{fmt(3200000)}</td><td className="text-right text-mono text-red">{fmt(5700000)}</td><td className="text-right text-mono" style={{ fontWeight: 700 }}>{fmt(25000000)}</td></tr>
                <tr><td className="text-mono">29-05-2026</td><td className="text-right text-mono">{fmt(22000000)}</td><td className="text-right text-mono text-green">{fmt(8700000)}</td><td className="text-right text-mono text-red">{fmt(3200000)}</td><td className="text-right text-mono" style={{ fontWeight: 700 }}>{fmt(27500000)}</td></tr>
                <tr><td className="text-mono">28-05-2026</td><td className="text-right text-mono">{fmt(21500000)}</td><td className="text-right text-mono text-green">{fmt(1800000)}</td><td className="text-right text-mono text-red">{fmt(1300000)}</td><td className="text-right text-mono" style={{ fontWeight: 700 }}>{fmt(22000000)}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-title"><span>📆</span> Period-Wise Cash Flow (Company-wise)</div>
          <div className="text-muted mb-8" style={{ fontSize: 11 }}>{periodFrom.split("-").reverse().join("-")} to {periodTo.split("-").reverse().join("-")}</div>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Company</th><th className="text-right">Opening</th><th className="text-right">Inflow</th><th className="text-right">Outflow</th><th className="text-right">Closing</th></tr></thead>
              <tbody>
                {COMPANIES.slice(0, 5).map((c, i) => (
                  <tr key={c}><td>{c}</td><td className="text-right text-mono">{fmt(3000000 + i * 500000)}</td><td className="text-right text-mono text-green">{fmt(800000 + i * 50000)}</td><td className="text-right text-mono text-red">{fmt(600000 + i * 40000)}</td><td className="text-right text-mono" style={{ fontWeight: 700 }}>{fmt(3200000 + i * 510000)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MODULE 2: PAYMENT VERIFICATION ─────────────────────────────────────────
function PaymentVerifyTab({ handleFileUpload, uploadedFiles }) {
  const samples = [
    { name: "WhatsApp_Chat_Vendor_Payment.txt", suggested: "Vendor Payment", confidence: 92 },
    { name: "Screenshot_UPI_2026-05-31.png", suggested: "Salary", confidence: 78 },
    { name: "PO_Notofire_4521.pdf", suggested: "Loan EMI", confidence: 41 },
  ];
  return (
    <div>
      <div className="section-head"><div><span className="module-tag">MODULE 2</span><div className="section-title" style={{ marginTop: 6 }}>Payment Verification & AI Analysis</div><div className="section-sub">Upload chats, screenshots, emails, POs & invoices — AI suggests payment nature</div></div></div>
      <div className="grid-2 mb-16">
        <div className="card">
          <div className="card-title"><span>📎</span> Upload Evidence</div>
          <label className="upload-zone" style={{ display: "block" }}>
            <div className="upload-icon">💬</div>
            <div className="upload-text"><strong>WhatsApp Chat · Screenshot · Email · PO · Invoice · Approval Note</strong></div>
            <div className="text-muted" style={{ fontSize: 11, marginTop: 4 }}>Drag & drop or click to upload (bulk supported)</div>
            <input type="file" multiple style={{ display: "none" }} onChange={handleFileUpload} />
          </label>
          {uploadedFiles.length > 0 && (
            <div style={{ marginTop: 12 }}>
              {uploadedFiles.slice(-3).map((f, i) => (
                <div key={i} className="row-center mb-8" style={{ background: "var(--ink3)", padding: "7px 10px", borderRadius: 6, border: "1px solid var(--border)" }}>
                  <span>📄</span><div className="flex-1" style={{ fontSize: 12 }}>{f.name}</div><span className="badge badge-blue">Queued</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="card">
          <div className="card-title"><span>🤖</span> AI Classification Queue</div>
          {samples.map((s, i) => (
            <div key={i} className="row-center mb-12" style={{ background: "var(--ink3)", padding: "10px", borderRadius: 8, border: "1px solid var(--border)" }}>
              <div className="flex-1">
                <div style={{ fontSize: 12, fontWeight: 500 }}>{s.name}</div>
                <div className="row-center mt-12" style={{ gap: 6 }}>
                  <span className="text-muted" style={{ fontSize: 11 }}>Suggested:</span>
                  <select className="inp" style={{ width: 150, padding: "3px 8px" }} defaultValue={s.suggested}>
                    <option>Vendor Payment</option><option>Salary</option><option>Loan EMI</option><option>Rent</option><option>Manual Entry</option>
                  </select>
                  <span className={`badge ${s.confidence > 75 ? "badge-green" : "badge-orange"}`}>{s.confidence}% match</span>
                </div>
              </div>
              <div className="row-center" style={{ gap: 6 }}>
                <button className="btn btn-sm btn-success">✓ Confirm</button>
                <button className="btn btn-sm btn-secondary">Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MODULE 3: MASTER DATA ──────────────────────────────────────────────────
function MasterDataTab() {
  const [section, setSection] = useState("bank");
  const [selCompany, setSelCompany] = useState("ATCL");
  return (
    <div>
      <div className="section-head"><div><span className="module-tag">MODULE 3</span><div className="section-title" style={{ marginTop: 6 }}>Master Data Management</div></div></div>
      <div className="row-center mb-16">
        {[["bank","🏦","Bank Account Master"],["company","🏛️","Company Master"],["property","🏢","Property Master"]].map(([k,i,l]) => (
          <button key={k} className={`btn ${section===k?"btn-primary":"btn-secondary"}`} onClick={() => setSection(k)}>{i} {l}</button>
        ))}
      </div>

      {section === "bank" && (
        <div className="card">
          <div className="section-head"><div className="card-title" style={{ marginBottom: 0 }}>Bank Account Master</div><button className="btn btn-primary btn-sm">+ Add Account</button></div>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>#</th><th>Company</th><th>Bank Name</th><th>Account No.</th><th>IFSC</th><th>Branch</th><th>Registered Email</th><th>Registered Mobile</th><th>Authorised Signatory</th></tr></thead>
              <tbody>
                {BANK_ROWS.slice(0, 8).map((b, i) => (
                  <tr key={b.no}>
                    <td className="text-muted">{i + 1}</td>
                    <td>{b.company}</td>
                    <td style={{ fontWeight: 500 }}>{b.authority}</td>
                    <td className="text-mono">XXXX{1000 + b.no}{b.no}21</td>
                    <td className="text-mono">{["HDFC0001234","ICIC0005678","SBIN0009012"][b.no % 3]}</td>
                    <td className="text-muted">{["Roorkee","Noida","New Delhi","Gurgaon"][b.no % 4]} Branch</td>
                    <td className="text-muted" style={{ fontSize: 10.5 }}>accounts@{b.company.split(" ")[0].toLowerCase()}.in</td>
                    <td className="text-mono">98XXXXXX{10 + b.no}</td>
                    <td className="text-muted">Mr. R. Sharma</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {section === "company" && (
        <div className="row" style={{ gap: 14 }}>
          <div className="card" style={{ width: 220, flexShrink: 0 }}>
            <div className="card-title">Companies</div>
            {COMPANIES.map(c => (
              <div key={c} onClick={() => setSelCompany(c)} className="row-center mb-8" style={{ cursor: "pointer", padding: "6px 8px", borderRadius: 6, background: selCompany === c ? "var(--ink3)" : "transparent", border: selCompany === c ? "1px solid var(--gold)" : "1px solid transparent" }}>
                <span style={{ fontSize: 12, color: selCompany === c ? "var(--gold2)" : "var(--text)" }}>{c}</span>
              </div>
            ))}
          </div>
          <div className="flex-1" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="card">
              <div className="card-title">{selCompany} — Statutory Details</div>
              <div className="grid-3">
                <div><div className="label">PAN</div><div className="text-mono">AALPA1234B</div></div>
                <div><div className="label">GSTIN</div><div className="text-mono">07AALPA1234B1ZP</div></div>
                <div><div className="label">CIN / Reg No.</div><div className="text-mono">U74120DL2010PTC123456</div></div>
              </div>
              <div className="divider" />
              <div className="grid-2">
                <div><div className="label">Director(s) with DIN</div><div>Mr. Rajesh Sharma — DIN 01234567<br/>Mrs. Priya Sharma — DIN 07654321</div></div>
                <div><div className="label">Shareholding Pattern</div><div>Rajesh Sharma — 60% · Priya Sharma — 40%</div></div>
              </div>
              <div className="divider" />
              <div className="grid-3">
                <div><div className="label">Registered Address</div><div style={{ fontSize: 11.5 }}>45, Industrial Area, Phase-II, Roorkee, Uttarakhand</div></div>
                <div><div className="label">Premises</div><span className="badge badge-blue">Owned</span></div>
                <div><div className="label">Loan Facility Availed</div><div style={{ fontSize: 11.5 }}>Term Loan — HDFC Bank<br/>CC Limit — HDFC Bank</div></div>
              </div>
            </div>
            <div className="grid-2">
              <div className="card">
                <div className="card-title">Top 5 Buyers</div>
                <div className="tbl-wrap"><table><thead><tr><th>Name</th><th>GSTIN</th><th>Email</th></tr></thead><tbody>
                  {["ABC Exports Pvt Ltd","XYZ Traders","PQR Logistics","LMN Corp","DEF Industries"].map((n,i)=>(
                    <tr key={i}><td>{n}</td><td className="text-mono">09AAAAA{1000+i}A1Z{i}</td><td className="text-muted" style={{fontSize:10.5}}>contact@{n.split(" ")[0].toLowerCase()}.com</td></tr>
                  ))}
                </tbody></table></div>
              </div>
              <div className="card">
                <div className="card-title">Top 5 Sellers</div>
                <div className="tbl-wrap"><table><thead><tr><th>Name</th><th>GSTIN</th><th>Email</th></tr></thead><tbody>
                  {["Fuel Corp India","Tyre World","Spare Parts Hub","Fleet Services Ltd","Tech Solutions"].map((n,i)=>(
                    <tr key={i}><td>{n}</td><td className="text-mono">07BBBBB{2000+i}B1Z{i}</td><td className="text-muted" style={{fontSize:10.5}}>sales@{n.split(" ")[0].toLowerCase()}.com</td></tr>
                  ))}
                </tbody></table></div>
              </div>
            </div>
            <div className="card">
              <div className="card-title">Document Folder</div>
              <div className="row-center" style={{ gap: 8, flexWrap: "wrap" }}>
                {["Registration Documents","Licenses","Director KYC","Share Certificates","Bank Documents"].map(f => (
                  <span key={f} className="chip">📁 {f}</span>
                ))}
                <button className="btn btn-sm btn-secondary">+ Upload</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {section === "property" && (
        <div className="card">
          <div className="section-head"><div className="card-title" style={{ marginBottom: 0 }}>Property Master</div><button className="btn btn-primary btn-sm">+ Add Property</button></div>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Property</th><th>Location</th><th>Floors</th><th>Owned/Rented</th><th>Linked Tenants</th></tr></thead>
              <tbody>
                <tr><td>Property A — Industrial Park</td><td>Roorkee, Uttarakhand</td><td>Ground, 1st, 2nd</td><td><span className="badge badge-blue">Owned</span></td><td>2 Active</td></tr>
                <tr><td>Property B — Tech Park</td><td>Sector 44, Gurgaon</td><td>Ground</td><td><span className="badge badge-blue">Owned</span></td><td>1 Active</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MODULE 4: REMINDERS ────────────────────────────────────────────────────
function RemindersTab() {
  const today = 18;
  return (
    <div>
      <div className="section-head"><div><span className="module-tag">MODULE 4</span><div className="section-title" style={{ marginTop: 6 }}>Monthly Reminder Task Management</div></div><button className="btn btn-primary">+ Add Reminder</button></div>

      <div className="card mb-16">
        <div className="card-title"><span>🗓️</span> Recurring Monthly Task Calendar</div>
        <div className="grid-auto">
          {RECURRING_TASKS.map((t, i) => (
            <div key={i} className="reminder-card row-center" style={{ background: t.day === today ? "rgba(212,160,23,.08)" : "var(--ink3)", borderColor: t.day === today ? "var(--gold)" : "var(--border)" }}>
              <div className={`day-pill ${t.day === today ? "today" : ""}`}>{t.day}</div>
              <div className="flex-1"><div style={{ fontSize: 12, fontWeight: 500 }}>{t.task}</div></div>
              <span className="tag">{t.category}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card-title" style={{ marginBottom: 12 }}><span>📌</span> Event-Based Reminders — Finance / Legal / Property</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {EVENT_REMINDERS.sort((a,b)=>a.daysLeft-b.daysLeft).map(r => (
          <div key={r.id} className={`reminder-card ${r.daysLeft<=3?"reminder-urgent":r.daysLeft<=10?"reminder-soon":""}`}>
            <div className="row-center">
              <span style={{ fontSize: 20 }}>{r.daysLeft<=3?"🚨":r.daysLeft<=10?"⚠️":"📅"}</span>
              <div className="flex-1">
                <div style={{ fontWeight: 600 }}>{r.title}</div>
                <div className="row-center mt-12" style={{ gap: 6 }}>
                  <span className="chip">📅 {r.due}</span>
                  <span className="tag">{r.category}</span>
                  {r.channel.map(c => <span key={c} className="badge badge-blue">{c}</span>)}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className={`stat-value ${r.daysLeft<=3?"text-red":r.daysLeft<=10?"text-orange":"text-blue"}`} style={{ fontSize: 20 }}>{r.daysLeft}d</div>
              </div>
              <button className="btn btn-sm btn-success">✓ Done</button>
            </div>
          </div>
        ))}
      </div>
      <div className="alert alert-info mt-12">🔔 Reminder cadence: 30 days · 15 days · 7 days · 2 days · Due date — via Email, WhatsApp, SMS & In-App Notification</div>
    </div>
  );
}

// ─── MODULE 5: INTER-COMPANY ─────────────────────────────────────────────────
function InterCompanyTab({ handleFileUpload }) {
  const idx = (name) => IC_COMPANIES.indexOf(name);
  const grid = Array.from({ length: IC_COMPANIES.length }, () => Array(IC_COMPANIES.length).fill(null));
  IC_PAIRS.forEach(p => {
    grid[idx(p.a)][idx(p.b)] = p.aTob;
    grid[idx(p.b)][idx(p.a)] = p.bToa;
  });

  return (
    <div>
      <div className="section-head">
        <div><span className="module-tag">MODULE 5</span><div className="section-title" style={{ marginTop: 6 }}>Inter-Company Reconciliation</div></div>
        <label className="btn btn-primary" style={{ cursor: "pointer" }}>📤 Upload Ledger (Excel/PDF/Tally/Busy)<input type="file" accept=".xlsx,.csv,.pdf" multiple style={{ display: "none" }} onChange={handleFileUpload} /></label>
      </div>

      <div className="card mb-16">
        <div className="card-title"><span>🔢</span> Inter Company Balance Matrix (24-05-2026)</div>
        <div className="matrix-wrap">
          <table className="matrix-table">
            <thead><tr><th className="rowhead">Company</th>{IC_COMPANIES.map(c => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>
              {IC_COMPANIES.map((row, r) => (
                <tr key={row}>
                  <td className="rowhead">{row}</td>
                  {IC_COMPANIES.map((col, c) => {
                    if (r === c) return <td key={col} className="diag">—</td>;
                    const v = grid[r][c];
                    if (v === null || v === undefined) return <td key={col} className="text-muted">_</td>;
                    return <td key={col} className={v < 0 ? "text-red" : "text-green"}>{fmtFull(v)}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span>✅</span> Reconciliation Summary</div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Company A</th><th>Company B</th><th className="text-right">A → B</th><th className="text-right">B → A</th><th>Status</th></tr></thead>
            <tbody>
              {IC_PAIRS.map((p, i) => {
                const matched = p.aTob !== null && p.bToa !== null && Math.abs(p.aTob + p.bToa) < 1;
                const oneSided = p.aTob === null || p.bToa === null;
                return (
                  <tr key={i}>
                    <td>{p.a}</td><td>{p.b}</td>
                    <td className="text-right text-mono">{p.aTob !== null ? fmtFull(p.aTob) : "—"}</td>
                    <td className="text-right text-mono">{p.bToa !== null ? fmtFull(p.bToa) : "—"}</td>
                    <td>{matched ? <span className="badge badge-green">🟢 Matched</span> : <span className="badge badge-red">🔴 Mismatch{oneSided ? " (One-sided)" : ""}</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── MODULE 6: TENANT MIS ─────────────────────────────────────────────────
function TenantTab() {
  const PROPERTIES = [
    { name: "Property A — Industrial Park, Roorkee", address: "Plot 12, Industrial Area, Roorkee, Uttarakhand", floors: [
      { floor: "Ground Floor", tenant: "XYZ Traders Pvt Ltd", deposit: 600000, rent: 120000, agreementDate: "01-04-2026", period: "01-04-2026 to 28-02-2027", notice: "3 Months", email: "accounts@xyztraders.com", kyc: "Uploaded", due: 0 },
      { floor: "1st Floor", tenant: "PQR Logistics", deposit: 1110000, rent: 185000, agreementDate: "01-07-2023", period: "01-07-2023 to 30-06-2026", notice: "2 Months", email: "finance@pqrlogistics.in", kyc: "Pending", due: 185000 },
      { floor: "2nd Floor", tenant: "Vacant", deposit: 0, rent: 0, agreementDate: "—", period: "—", notice: "—", email: "—", kyc: "—", due: 0 },
    ]},
    { name: "Property B — Tech Park, Gurgaon", address: "Block C, Sector 44, Gurgaon, Haryana", floors: [
      { floor: "Ground Floor", tenant: "LMN Cold Storage", deposit: 1920000, rent: 320000, agreementDate: "01-01-2025", period: "01-01-2025 to 31-12-2027", notice: "6 Months", email: "ops@lmncoldstorage.com", kyc: "Uploaded", due: 0 },
    ]},
  ];
  const allFloors = PROPERTIES.flatMap(p => p.floors);
  const totalRent = allFloors.reduce((a, f) => a + f.rent, 0);
  const totalDue = allFloors.reduce((a, f) => a + f.due, 0);
  const vacant = allFloors.filter(f => f.tenant === "Vacant").length;

  return (
    <div>
      <div className="section-head"><div><span className="module-tag">MODULE 6</span><div className="section-title" style={{ marginTop: 6 }}>Tenant MIS Management</div></div><button className="btn btn-primary">+ Add Tenant</button></div>
      <div className="grid-4 mb-16">
        <div className="stat-tile"><div className="stat-label">Monthly Rent Roll</div><div className="stat-value stat-pos">{fmt(totalRent)}</div></div>
        <div className="stat-tile"><div className="stat-label">Overdue Rent</div><div className="stat-value stat-neg">{fmt(totalDue)}</div></div>
        <div className="stat-tile"><div className="stat-label">Vacant Units</div><div className="stat-value stat-warn">{vacant}</div></div>
        <div className="stat-tile"><div className="stat-label">Total Security Deposits</div><div className="stat-value stat-neu">{fmt(allFloors.reduce((a,f)=>a+f.deposit,0))}</div></div>
      </div>
      {PROPERTIES.map((p, pi) => (
        <div className="card mb-16" key={pi}>
          <div className="card-title"><span>🏢</span> {p.name}</div>
          <div className="text-muted mb-12" style={{ fontSize: 11 }}>{p.address}</div>
          {p.floors.map((f, fi) => (
            <div className="floor-block" key={fi}>
              <div className="row-center mb-8">
                <span className="badge badge-gold">{f.floor}</span>
                {f.tenant === "Vacant" ? <span className="badge badge-red">Vacant</span> : <span className="badge badge-green">Occupied</span>}
              </div>
              {f.tenant !== "Vacant" && (
                <div className="grid-4" style={{ fontSize: 11.5 }}>
                  <div><div className="label">Tenant</div>{f.tenant}</div>
                  <div><div className="label">Rent / Deposit</div>{fmt(f.rent)} / {fmt(f.deposit)}</div>
                  <div><div className="label">Agreement Period</div>{f.period}</div>
                  <div><div className="label">Notice Period</div>{f.notice}</div>
                  <div><div className="label">Email</div>{f.email}</div>
                  <div><div className="label">KYC Docs</div><span className={`badge ${f.kyc === "Uploaded" ? "badge-green" : "badge-orange"}`}>{f.kyc}</span></div>
                  <div><div className="label">Dues</div><span className={f.due > 0 ? "text-red" : "text-green"}>{f.due > 0 ? fmt(f.due) : "Nil"}</span></div>
                  <div><button className="btn btn-sm btn-secondary">📎 Documents</button></div>
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── MODULE 7: BACKUP & RETENTION ────────────────────────────────────────────
function BackupTab() {
  const history = [
    { month: "April 2026", date: "01-05-2026", type: "Cloud", status: "Completed" },
    { month: "March 2026", date: "01-04-2026", type: "Local + Cloud", status: "Completed" },
    { month: "February 2026", date: "02-03-2026", type: "Cloud", status: "Completed" },
  ];
  return (
    <div>
      <div className="section-head"><div><span className="module-tag">MODULE 7</span><div className="section-title" style={{ marginTop: 6 }}>Data Retention & Backup</div></div></div>
      <div className="alert alert-warn">📅 <strong>Please take backup for May 2026</strong> — month-end backup alert triggered automatically</div>
      <div className="grid-2 mb-16">
        <div className="card">
          <div className="card-title"><span>🗄️</span> Retention Policy</div>
          <div style={{ fontSize: 12.5, lineHeight: 1.7 }}>Data is retained for <strong>2 years</strong> on the active system. Older records are auto-archived and remain retrievable on request.</div>
          <div className="divider" />
          <div className="row-center" style={{ gap: 8 }}>
            <button className="btn btn-primary">⬇ Download Backup Now</button>
            <button className="btn btn-secondary">☁ Cloud Backup Now</button>
          </div>
        </div>
        <div className="card">
          <div className="card-title"><span>📈</span> Storage Window</div>
          <div className="progress-bar mb-8"><div className="progress-fill" style={{ width: "62%", background: "var(--gold)" }} /></div>
          <div className="text-muted" style={{ fontSize: 11 }}>14.9 months of 24 months retention window used</div>
        </div>
      </div>
      <div className="card">
        <div className="card-title"><span>📋</span> Backup History</div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Month</th><th>Backup Taken On</th><th>Type</th><th>Status</th></tr></thead>
            <tbody>{history.map((h, i) => (<tr key={i}><td>{h.month}</td><td className="text-mono">{h.date}</td><td>{h.type}</td><td><span className="badge badge-green">{h.status}</span></td></tr>))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── MODULE 8: CREDENTIALS ───────────────────────────────────────────────────
function CredentialsTab() {
  const [show, setShow] = useState({});
  const toggle = (k) => setShow(p => ({ ...p, [k]: !p[k] }));
  return (
    <div>
      <div className="section-head"><div><span className="module-tag">MODULE 8</span><div className="section-title" style={{ marginTop: 6 }}>Credentials & Compliance Vault</div></div><button className="btn btn-primary">+ Add Credential</button></div>
      <div className="alert alert-warn mb-12">🔒 Encrypted storage with role-based access — only authorised users can reveal passwords.</div>
      {CREDENTIALS_BY_COMPANY.map((grp, gi) => (
        <div className="card mb-16" key={gi}>
          <div className="card-title"><span>🏛️</span> {grp.company}</div>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Platform</th><th>Username / ID</th><th>Password</th><th>URL</th><th>Action</th></tr></thead>
              <tbody>
                {grp.creds.map((c, i) => {
                  const key = `${gi}-${i}`;
                  return (
                    <tr key={key}>
                      <td style={{ fontWeight: 500 }}>{c.platform}</td>
                      <td className="text-mono">{c.user}</td>
                      <td className="text-mono">{show[key] ? "P@ssw0rd!2026" : "••••••••"}</td>
                      <td className="text-muted" style={{ fontSize: 10.5 }}>{c.url}</td>
                      <td><button className="btn btn-sm btn-secondary" onClick={() => toggle(key)}>{show[key] ? "🙈 Hide" : "👁 Show"}</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── MODULE 9: LITIGATION ────────────────────────────────────────────────────
function LitigationTab() {
  const groups = [...new Set(LITIGATION_MATTERS.map(l => l.group))];
  return (
    <div>
      <div className="section-head"><div><span className="module-tag">MODULE 9</span><div className="section-title" style={{ marginTop: 6 }}>Litigation & Notice Management</div></div><button className="btn btn-primary">+ Add Matter</button></div>
      <div className="alert alert-danger mb-12">⚖️ Upcoming: GST Reply due 20-06-2026 · IT Hearing 10-07-2026</div>
      {groups.map(g => (
        <div key={g} className="mb-16">
          <div className="card-title" style={{ marginBottom: 10 }}><span>📂</span> {g}</div>
          {LITIGATION_MATTERS.filter(l => l.group === g).map(l => (
            <div className="card mb-12" key={l.id}>
              <div className="row">
                <div className="flex-1">
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>{l.type}</div>
                  <div className="text-muted mb-8" style={{ fontSize: 11.5 }}>{l.particulars}</div>
                  <div className="row-center" style={{ gap: 8 }}>
                    <span className="chip">🏢 {l.company}</span>
                    <span className="chip">📅 Period: {l.period}</span>
                    <span className="chip">📨 Notice: {l.noticeDate}</span>
                    <span className="chip text-orange">⏰ Due: {l.dueDate}</span>
                    <span className="chip">👤 {l.officer}</span>
                    <span className="chip">📍 {l.origin}</span>
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div className="text-mono text-red" style={{ fontSize: 16, fontWeight: 700 }}>{fmt(l.amount)}</div>
                  <span className={`badge ${l.status==="Reply Pending"?"badge-red":l.status==="Hearing Scheduled"?"badge-orange":"badge-blue"}`}>{l.status}</span>
                </div>
              </div>
              <div className="divider" />
              <div className="row-center" style={{ gap: 8 }}>
                <button className="btn btn-sm btn-secondary">📎 Attach Documents</button>
                <button className="btn btn-sm btn-secondary">📝 Add Note</button>
                <button className="btn btn-sm btn-secondary">📅 Set Next Hearing</button>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── MODULE 10: DOCUMENT MANAGEMENT ──────────────────────────────────────────
function DocumentsTab({ handleFileUpload }) {
  const categories = [
    { icon: "📋", label: "Company Documents", items: "GST Certificate · PAN · TAN · MSME", count: 14 },
    { icon: "🏦", label: "Banking", items: "Cancelled Cheques · PDC Cheque Details", count: 18 },
    { icon: "🏛️", label: "Loan Documents", items: "Sanction Letters · Agreements", count: 6 },
    { icon: "📈", label: "Investments", items: "FD · BG · EMD · Security Deposit", count: 9 },
    { icon: "🚗", label: "Vehicles", items: "RC · Insurance · Pollution Certificate", count: 11 },
    { icon: "🏢", label: "Properties", items: "Lease Agreement · Registry · NOC", count: 7 },
  ];
  return (
    <div>
      <div className="section-head">
        <div><span className="module-tag">MODULE 10</span><div className="section-title" style={{ marginTop: 6 }}>Document Management System</div></div>
        <label className="btn btn-primary" style={{ cursor: "pointer" }}>📤 Upload Document<input type="file" multiple style={{ display: "none" }} onChange={handleFileUpload} /></label>
      </div>
      <div className="alert alert-info mb-12">📅 Renewal Alerts: Vehicle Insurance (4 days) · BG Ref BG/2024/001 (21 days) · MSME Certificate (60 days)</div>
      <div className="grid-auto">
        {categories.map((c, i) => (
          <div className="card" key={i}>
            <div style={{ fontSize: 26, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>{c.label}</div>
            <div className="text-muted mb-8" style={{ fontSize: 10.5 }}>{c.items}</div>
            <div className="row-center" style={{ justifyContent: "space-between" }}>
              <span className="badge badge-blue">{c.count} files</span>
              <button className="btn btn-sm btn-secondary">View</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MODULE 11: FIXED ASSETS ─────────────────────────────────────────────────
function AssetsTab({ handleFileUpload }) {
  return (
    <div>
      <div className="section-head"><div><span className="module-tag">MODULE 11</span><div className="section-title" style={{ marginTop: 6 }}>Fixed Assets Register</div></div><button className="btn btn-primary">+ Add Asset</button></div>
      <div className="grid-4 mb-16">
        <div className="stat-tile"><div className="stat-label">Total Assets</div><div className="stat-value stat-neu">{FIXED_ASSETS.length}</div></div>
        <div className="stat-tile"><div className="stat-label">Gross Block</div><div className="stat-value stat-warn">{fmt(FIXED_ASSETS.reduce((a,f)=>a+f.value,0))}</div></div>
        <div className="stat-tile"><div className="stat-label">Net Block (WDV)</div><div className="stat-value stat-pos">{fmt(FIXED_ASSETS.reduce((a,f)=>a+f.wdv,0))}</div></div>
        <div className="stat-tile"><div className="stat-label">Pending Verification</div><div className="stat-value stat-neg">{FIXED_ASSETS.filter(a=>!a.verified).length}</div></div>
      </div>
      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Asset Code</th><th>Description</th><th>Category</th><th>Company</th><th>Location</th><th>Dept.</th><th>Serial / Model</th><th className="text-right">Cost</th><th className="text-right">WDV</th><th>Purchase Date</th><th>Docs</th><th>Verified</th></tr></thead>
            <tbody>
              {FIXED_ASSETS.map(a => (
                <tr key={a.id}>
                  <td className="text-mono">{a.code}</td>
                  <td style={{ fontWeight: 500 }}>{a.asset}</td>
                  <td><span className="badge badge-blue">{a.category}</span></td>
                  <td className="text-muted">{a.company}</td>
                  <td className="text-muted">{a.location}</td>
                  <td className="text-muted">{a.dept}</td>
                  <td className="text-mono" style={{ fontSize: 10.5 }}>{a.serial}</td>
                  <td className="text-right text-mono">{fmt(a.value)}</td>
                  <td className="text-right text-mono text-green">{fmt(a.wdv)}</td>
                  <td className="text-mono">{a.purchaseDate}</td>
                  <td><label className="btn btn-sm btn-secondary" style={{ cursor: "pointer" }}>📎<input type="file" style={{ display: "none" }} onChange={handleFileUpload} /></label></td>
                  <td>{a.verified ? <span className="badge badge-green">✓ Verified</span> : <span className="badge badge-orange">Pending</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── MODULE 12: BOM ──────────────────────────────────────────────────────────
function BOMTab() {
  const bom = [
    { product: "Armoured Cable - 3C x 95 sqmm", rm: "Copper Wire (450kg) + XLPE Compound (60kg) + Steel Tape (40kg)", output: "1000 mtr", scrap: "8.5 kg Copper", scrapVal: 5950, efficiency: 96 },
    { product: "Fire Hydrant Valve Assembly", rm: "Cast Iron Body (12kg) + Brass Fittings (2kg) + Rubber Seal (0.3kg)", output: "20 units", scrap: "0.6 kg Brass turnings", scrapVal: 480, efficiency: 95 },
    { product: "PVC Insulated Wire - 1.5 sqmm", rm: "Copper Rod (80kg) + PVC Compound (15kg)", output: "5000 mtr", scrap: "1.2 kg Copper", scrapVal: 840, efficiency: 98 },
  ];
  return (
    <div>
      <div className="section-head"><div><span className="module-tag">MODULE 12</span><div className="section-title" style={{ marginTop: 6 }}>Bill of Materials & Production Analysis</div></div><button className="btn btn-primary">+ Add BOM</button></div>
      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Finished Product</th><th>Raw Materials Consumed</th><th>Output</th><th>Wastage / Scrap</th><th className="text-right">Scrap Value</th><th>Efficiency (Std vs Actual)</th></tr></thead>
            <tbody>
              {bom.map((b, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{b.product}</td>
                  <td className="text-muted">{b.rm}</td>
                  <td><span className="badge badge-green">{b.output}</span></td>
                  <td><span className="badge badge-red">⚠ {b.scrap}</span></td>
                  <td className="text-right text-mono text-orange">{fmt(b.scrapVal)}</td>
                  <td><div className="row-center" style={{ gap: 8 }}><div className="progress-bar flex-1"><div className="progress-fill" style={{ width: `${b.efficiency}%`, background: b.efficiency > 95 ? "var(--green)" : "var(--orange)" }} /></div><span className="text-mono" style={{ fontSize: 11 }}>{b.efficiency}%</span></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── MODULE 13: EMI SCHEDULER ─────────────────────────────────────────────────
function EMITab() {
  return (
    <div>
      <div className="section-head"><div><span className="module-tag">MODULE 13</span><div className="section-title" style={{ marginTop: 6 }}>EMI Scheduler — Loan Master</div></div><button className="btn btn-primary">+ Add Loan</button></div>
      <div className="alert alert-danger mb-12">⚡ EMI ₹2,45,000 Due on 05-07-2026 — HDFC Bank Term Loan (ATCL)</div>
      <div className="grid-4 mb-16">
        <div className="stat-tile"><div className="stat-label">Total Monthly EMI</div><div className="stat-value stat-neg">{fmt(EMIS.reduce((a,e)=>a+e.emi,0))}</div></div>
        <div className="stat-tile"><div className="stat-label">Total Outstanding</div><div className="stat-value stat-warn">{fmt(EMIS.reduce((a,e)=>a+e.outstanding,0))}</div></div>
        <div className="stat-tile"><div className="stat-label">Active Loans</div><div className="stat-value stat-neu">{EMIS.length}</div></div>
        <div className="stat-tile"><div className="stat-label">Due ≤ 7 Days</div><div className="stat-value stat-neg">{EMIS.filter(e=>e.daysLeft<=7).length}</div></div>
      </div>
      <div className="tbl-wrap mb-16">
        <table>
          <thead><tr><th>Loan</th><th>Company</th><th>Mortgage/Free</th><th>Bank</th><th>EMI Deduct A/c</th><th className="text-right">EMI Amount</th><th>Due Day</th><th className="text-right">Outstanding</th></tr></thead>
          <tbody>
            {EMIS.map(e => (
              <tr key={e.id}>
                <td style={{ fontWeight: 500 }}>{e.loan}</td><td>{e.company}</td>
                <td><span className={`badge ${e.type === "Mortgage" ? "badge-orange" : "badge-blue"}`}>{e.type}</span></td>
                <td className="text-muted">{e.bank}</td><td className="text-mono" style={{ fontSize: 10.5 }}>{e.account}</td>
                <td className="text-right text-mono text-red">{fmt(e.emi)}</td><td>{e.dueDay} of month</td>
                <td className="text-right text-mono">{fmt(e.outstanding)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {EMIS.sort((a,b)=>a.daysLeft-b.daysLeft).map(e => (
          <div key={e.id} className={`card ${e.daysLeft<=2?"reminder-urgent":e.daysLeft<=7?"reminder-soon":""}`}>
            <div className="row-center">
              <div style={{ fontSize: 22 }}>{e.daysLeft<=2?"🚨":e.daysLeft<=7?"⚠️":"🏦"}</div>
              <div className="flex-1"><div style={{ fontWeight: 600 }}>{e.loan} — {e.company}</div><div className="text-muted" style={{ fontSize: 11 }}>Next Due: {e.nextDue}</div></div>
              <div style={{ textAlign: "right" }}><div className="text-mono text-red" style={{ fontWeight: 700 }}>{fmt(e.emi)}</div></div>
              <div style={{ textAlign: "center", minWidth: 50 }}><div className={`stat-value ${e.daysLeft<=2?"text-red":e.daysLeft<=7?"text-orange":"text-blue"}`} style={{ fontSize: 18 }}>{e.daysLeft}d</div></div>
              <button className="btn btn-sm btn-success">✓ Paid</button>
            </div>
          </div>
        ))}
      </div>
      <div className="alert alert-info mt-12">🔔 Alert cadence: 7 days · 3 days · 2 days · Due date — Dashboard notification example: "EMI ₹4,50,000 Due on 03-06-2026"</div>
    </div>
  );
}

// ─── ROLES & ACCESS ───────────────────────────────────────────────────────────
function RolesTab() {
  const users = [
    { name: "Rajesh Sharma", role: "Owner / Director", access: "All Modules", level: "Add, Alter, View" },
    { name: "Priya Sharma", role: "Finance Head", access: "Cash Flow, EMI, Credentials, Inter-Company", level: "Add, Alter, View" },
    { name: "Anil Verma", role: "Accountant", access: "Cash Flow, Master Data, Reminders", level: "Add, View" },
    { name: "Sunita Rao", role: "Legal Counsel", access: "Litigation & Notices", level: "Add, Alter, View" },
    { name: "Property Manager", role: "Property Manager", access: "Tenant MIS, Documents", level: "Add, Alter, View" },
  ];
  return (
    <div>
      <div className="section-head"><div className="section-title">Roles & Access Matrix</div><button className="btn btn-primary">+ Add User</button></div>
      <div className="alert alert-info mb-12">🔐 All users can Add / Alter / View their assigned modules. Delete access is disabled for everyone by design.</div>
      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>User</th><th>Role</th><th>Module Access</th><th>Permission Level</th><th>Share Link</th></tr></thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 500 }}>{u.name}</td><td className="text-muted">{u.role}</td>
                  <td className="text-muted" style={{ fontSize: 11 }}>{u.access}</td>
                  <td><span className="badge badge-green">{u.level}</span></td>
                  <td><button className="btn btn-sm btn-secondary">🔗 Share Secure Link</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
