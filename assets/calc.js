/* apink. Kalkulator Performa Iklan. Semua angka adalah perkiraan; ubah di blok P, IND, CLOSE. */
(function () {
  "use strict";
  var WA = "6281908775817", MIN_DAILY = 18500;

  /* Platform. cpm/cpc dalam Rp. Meta CPM: Rp15rb-40rb (Arfadia, mengutip MixistDigital 2025, estimasi).
     Sisanya asumsi apink, bukan data publik. k = terburuk, t = tengah, o = terbaik. */
  var P = {
    meta:   { cost: "cpm", c: { k: 40000, t: 25000, o: 15000 }, ctr: { k: .006, t: .010, o: .014 }, chat: { k: .25, t: .35, o: .45 } },
    tiktok: { cost: "cpm", c: { k: 30000, t: 18000, o: 10000 }, ctr: { k: .005, t: .008, o: .012 }, chat: { k: .20, t: .30, o: .40 } },
    google: { cost: "cpc", c: { k: 6000, t: 3500, o: 1800 },   ctr: { k: .03, t: .05, o: .07 },     chat: { k: .15, t: .25, o: .35 } }
  };
  var LEAD = { k: .01, t: .03, o: .06 };          /* halaman web jadi lead, rentang 1-8% */
  var FREQ = { k: 2.5, t: 2.0, o: 1.5 };
  var IND = { fnb: .9, fashion: 1, beauty: 1.15, gadget: 1.1, edu: 1.1, service: 1.3, property: 1.6, other: 1 };
  /* Rata-rata konversi di backend (asumsi apink): chat jadi beli, klik jadi beli */
  var CLOSE = { fnb: .25, fashion: .15, beauty: .15, gadget: .08, edu: .10, service: .08, property: .02, other: .10 };
  var CLICKBUY = { fnb: .03, fashion: .02, beauty: .02, gadget: .015, edu: .01, service: .01, property: .003, other: .015 };

  /* Rentang yang ditampilkan memakai kisaran umum (bagian tengah), bukan kasus ekstrem terburuk atau terbaik */
  function nar(o) { return { k: Math.sqrt(o.k * o.t), t: o.t, o: Math.sqrt(o.t * o.o) }; }
  Object.keys(P).forEach(function (n) { P[n].c = nar(P[n].c); P[n].ctr = nar(P[n].ctr); P[n].chat = nar(P[n].chat); });
  LEAD = nar(LEAD); FREQ = nar(FREQ);

  var S = {
    id: {
      budgetHint: "Sekitar {t} selama {d} hari.", minErr: "Budget minimal Rp18.500 per hari.", small: " Di bawah Rp20.000 per hari biasanya terlalu kecil untuk membaca hasil.",
      days: "{n} hari",
      ind: { fnb: "Makanan dan minuman", fashion: "Fashion dan aksesori", beauty: "Kecantikan dan kesehatan", gadget: "Elektronik dan gadget", edu: "Kelas, kursus, edukasi", service: "Jasa dan B2B", property: "Properti", other: "Lainnya" },
      dest: { wa: "WhatsApp", shopee: "Shopee", gofood: "GoFood", web: "Website", store: "Toko fisik" },
      obj: { awareness: "Awareness (dikenal)", traffic: "Traffic (klik ke link)", leads: "Leads (chat atau formulir)", sales: "Sales (pembelian)" },
      w_track: "Pembelian di {d} tidak bisa dilacak oleh iklan, jadi iklan dioptimasi ke klik. Hitungan memakai klik.",
      w_sales: "Objective Sales butuh data pembelian di website. Hitungan memakai klik.",
      w_aware: "Awareness diukur dari tayangan dan jangkauan, bukan chat atau pembelian.",
      w_store: "Kunjungan langsung ke toko tidak bisa dilacak. Hitungan memakai chat atau telepon dari iklan.",
      w_google: "Google Ads menjangkau orang yang sedang mencari, jadi tidak ada objective Awareness.",
      minBudget: "Isi budget minimal Rp18.500 per hari untuk melihat perkiraan.",
      imp: "Tayangan", impS: "kali iklan muncul", clk: "Klik", clkS: "klik ke link", reach: "Jangkauan", reachS: "orang berbeda",
      resOf: "Hasil: {u}", inDays: "dalam {d} hari", est: "estimasi", perDay: "per hari", cost: "Biaya per {u}", costS: "kisaran umum", cost1k: "Biaya per 1.000 jangkauan",
      u: { reach: "jangkauan", click: "klik", chat: "chat", store: "chat atau telepon", lead: "lead" },
      to: " sampai ",
      buyers: "Pembeli", buyersS: "perkiraan dari hasil di atas", rev: "Omzet", revS: "bukan untung", roas: "Omzet per Rp1 iklan", roasS: "belum termasuk biaya jasa",
      profit: "Untung per 1 penjualan", profitS: "harga jual x untung kotor", cpb: "Biaya iklan per 1 pembeli", cpbS: "kisaran umum",
      v_ok: "Aman. Iklan ini kemungkinan besar balik modal.", v_ok_t: "Dalam semua skenario, biaya iklan untuk dapat 1 pembeli ({c}) masih lebih kecil dari untung per penjualan ({p}).",
      v_mid: "Kemungkinan untung, tapi jangan asal tambah budget.", v_mid_t: "Kalau hasilnya rata-rata, iklan ini untung (biaya per pembeli sekitar {c}, untung per penjualan {p}). Kalau hasilnya jelek, bisa rugi. Coba dengan budget kecil dulu.",
      v_risk: "Berisiko. Baru untung kalau semuanya berjalan sangat baik.", v_risk_t: "Untung per penjualan hanya {p}, sedangkan biaya iklan per pembeli biasanya {c}. Perbaiki penawaran, harga, atau materi iklan sebelum menambah budget.",
      v_bad: "Belum layak. Hitungannya belum balik modal.", v_bad_t: "Bahkan di kondisi terbaik, biaya iklan untuk dapat 1 pembeli ({c}) lebih besar dari untung per penjualan ({p}). Naikkan untung per penjualan atau cari cara lain dulu.",
      lblBar: "Biaya iklan per pembeli", lgR: "Rentang biaya per pembeli", lgM: "Skenario tengah", lgB: "Untung per penjualan",
      bepWord: "Batas BEP",
      noBep: "Isi harga jual dan untung kotor untuk melihat apakah iklan ini balik modal.",
      cta: "Cek posisi akun saya (audit mini)",
      heroL: "Iklan ini balik modal di", heroU: "pembeli", heroS: "Kisaran umum menghasilkan {x} pembeli dari budget {b}.", heroN: "Dengan asumsi ini, balik modal butuh {n} pembeli, di atas kisaran umum ({x}).",
      scH: ["Skenario", "Pembeli", "Omzet", "Sisa setelah iklan"],
      wiT: "Coba ubah asumsinya", wiRep: "Kecepatan balas chat", wiRepO: ["Lambat", "Rata-rata", "Cepat"], wiCre: "Kekuatan materi iklan", wiCreO: ["Lemah", "Rata-rata", "Kuat"], wiNote: "Pengaruh keduanya adalah asumsi apink, bukan jaminan.",
      hookT: "Di mana posisi akun Anda di kisaran ini?", hookP: "Ini kisaran rata-rata. Posisi akun Anda di bagian bawah atau atas ditentukan tiga hal: penawaran, materi iklan, dan kecepatan balas chat. Audit mini membantu melihatnya.",
      wa: "Halo apink, saya sudah coba kalkulator performa iklan. Platform: {pl}. Industri: {i}. Budget {b} per hari selama {d} hari. Tujuan: {de}. Objective: {o}.{r}{h} Mohon bantu audit akun saya.",
      waR: " Perkiraan {u}: {x}.", waH: " Akun saya: {h}.",
      srcT: "Dari mana angka ini?",
      s1: "Biaya tayang Meta di Indonesia memakai rentang Rp15.000 sampai Rp40.000 per 1.000 tayangan, dari ringkasan <a href=\"https://www.arfadia.com/resources/digital-marketing-benchmark-indonesia-2026\" rel=\"noopener\" target=\"_blank\">Arfadia</a> yang mengutip MixistDigital 2025 (berlabel estimasi di sumbernya). Konversi halaman web ke lead memakai rentang 1 sampai 8 persen dari sumber yang sama.",
      s2: "Angka TikTok Ads dan Google Ads, CTR, klik jadi chat, penyesuaian industri, dan rata-rata konversi menjadi pembeli adalah asumsi pasar iklan di Indonesia berdasarkan research.",
      s3: "Data benchmark publik Indonesia per industri masih terbatas, karena itu hasil ditampilkan sebagai kisaran umum (bagian tengah dari rentang pasar, tanpa kasus ekstrem), bukan satu angka.",
      th: ["Skenario", "Biaya", "CTR", "Klik jadi chat"], sc: ["Konservatif", "Tengah", "Optimis"], cpm: "CPM", cpc: "CPC"
    },
    en: {
      budgetHint: "About {t} over {d} days.", minErr: "Minimum budget is Rp18,500 per day.", small: " Below Rp20,000 per day is usually too small to read results.",
      days: "{n} days",
      ind: { fnb: "Food and beverage", fashion: "Fashion and accessories", beauty: "Beauty and health", gadget: "Electronics and gadgets", edu: "Classes, courses, education", service: "Services and B2B", property: "Property", other: "Other" },
      dest: { wa: "WhatsApp", shopee: "Shopee", gofood: "GoFood", web: "Website", store: "Physical store" },
      obj: { awareness: "Awareness", traffic: "Traffic (link clicks)", leads: "Leads (chats or forms)", sales: "Sales (purchases)" },
      w_track: "Purchases on {d} cannot be tracked by ads, so ads are optimized for clicks. Calculation uses clicks.",
      w_sales: "The Sales objective needs purchase data on a website. Calculation uses clicks.",
      w_aware: "Awareness is measured by impressions and reach, not chats or purchases.",
      w_store: "Walk-in store visits cannot be tracked. Calculation uses chats or calls from the ad.",
      w_google: "Google Ads reaches people who are already searching, so there is no Awareness objective.",
      minBudget: "Enter at least Rp18,500 per day to see an estimate.",
      imp: "Impressions", impS: "times the ad is shown", clk: "Clicks", clkS: "clicks to the link", reach: "Reach", reachS: "unique people",
      resOf: "Result: {u}", inDays: "in {d} days", est: "estimate", perDay: "per day", cost: "Cost per {u}", costS: "typical range", cost1k: "Cost per 1,000 reach",
      u: { reach: "reach", click: "click", chat: "chat", store: "chat or call", lead: "lead" },
      to: " to ",
      buyers: "Buyers", buyersS: "estimated from the result above", rev: "Revenue", revS: "not profit", roas: "Revenue per Rp1 of ads", roasS: "service fee not included",
      profit: "Profit per sale", profitS: "price x gross margin", cpb: "Ad cost per buyer", cpbS: "typical range",
      v_ok: "Safe. This ad will most likely pay for itself.", v_ok_t: "In every scenario, the ad cost to get 1 buyer ({c}) is below the profit per sale ({p}).",
      v_mid: "Likely profitable, but do not raise the budget blindly.", v_mid_t: "With average results this ad is profitable (cost per buyer about {c}, profit per sale {p}). With poor results it can lose money. Start with a small budget.",
      v_risk: "Risky. Only profitable if everything goes very well.", v_risk_t: "Profit per sale is only {p}, while ad cost per buyer is usually {c}. Improve the offer, price, or creative before adding budget.",
      v_bad: "Not viable yet. The numbers do not break even.", v_bad_t: "Even in the best case, the ad cost to get 1 buyer ({c}) is higher than the profit per sale ({p}). Raise profit per sale or look for another channel first.",
      lblBar: "Ad cost per buyer", lgR: "Cost per buyer range", lgM: "Middle scenario", lgB: "Profit per sale",
      bepWord: "BEP limit",
      noBep: "Enter price and gross margin to see whether this ad breaks even.",
      cta: "Check my account position (mini audit)",
      heroL: "This ad breaks even at", heroU: "buyers", heroS: "The typical range gives {x} buyers from a {b} budget.", heroN: "With these assumptions, breaking even needs {n} buyers, above the typical range ({x}).",
      scH: ["Scenario", "Buyers", "Revenue", "Left after ads"],
      wiT: "Try changing the assumptions", wiRep: "Chat reply speed", wiRepO: ["Slow", "Average", "Fast"], wiCre: "Ad creative strength", wiCreO: ["Weak", "Average", "Strong"], wiNote: "The effect of both is an apink assumption, not a guarantee.",
      hookT: "Where does your account sit in this range?", hookP: "This is an average range. Whether your account lands in the lower or upper part depends on three things: your offer, ad creative, and chat reply speed. A mini audit helps you see it.",
      wa: "Hi apink, I tried the ad performance calculator. Platform: {pl}. Industry: {i}. Budget {b} per day for {d} days. Goal: {de}. Objective: {o}.{r}{h} Please help audit my account.",
      waR: " Estimated {u}: {x}.", waH: " My account: {h}.",
      srcT: "Where do these numbers come from?",
      s1: "Meta cost per 1,000 impressions in Indonesia uses a range of Rp15,000 to Rp40,000, from a summary by <a href=\"https://www.arfadia.com/resources/digital-marketing-benchmark-indonesia-2026\" rel=\"noopener\" target=\"_blank\">Arfadia</a> citing MixistDigital 2025 (labeled as estimates at the source). Website to lead conversion uses a 1 to 8 percent range from the same source.",
      s2: "TikTok Ads and Google Ads figures, CTR, click to chat rate, industry adjustments, and average buyer conversion are assumptions of the Indonesian ad market based on research.",
      s3: "Public Indonesian benchmarks per industry are still limited, so results are shown as a typical range (the middle of the market range, without extreme cases), not a single number.",
      th: ["Scenario", "Cost", "CTR", "Click to chat"], sc: ["Conservative", "Middle", "Optimistic"], cpm: "CPM", cpc: "CPC"
    },
    st: {
      id: { nav: "", h1: "", plan: "Rencana iklan", platform: "Platform iklan", budget: "Budget per hari (Rp)", days: "Durasi", ind: "Industri", dest: "Tujuan: pembeli diarahkan ke", obj: "Objective campaign", bep: "Uji BEP (Break Even Point)", opt: "Opsional", bephint: "BEP adalah titik saat biaya iklan sama dengan untung penjualan. Di bawah itu untung, di atas itu rugi.", price: "Harga jual rata-rata (Rp)", margin: "Untung kotor (%)", handle: "Akun IG atau TikTok (opsional)", need: "Curhat dikit kebutuhan dan kendala Anda (opsional)", est: "Perkiraan hasil", disc: "Perkiraan ini bukan data akun Anda. Hasil nyata bergantung materi iklan, penawaran, dan kondisi pasar.", lead: "Sebelum berinvestasi lewat iklan, cari tahu dulu perkiraan hasil yang bisa Anda dapat." },
      en: { plan: "Ad plan", platform: "Ad platform", budget: "Daily budget (Rp)", days: "Duration", ind: "Industry", dest: "Goal: send buyers to", obj: "Campaign objective", bep: "BEP test (Break Even Point)", opt: "Optional", bephint: "BEP is the point where ad cost equals sales profit. Below it you profit, above it you lose.", price: "Average selling price (Rp)", margin: "Gross margin (%)", handle: "IG or TikTok account (optional)", need: "Tell us a bit about your needs and challenges (optional)", est: "Estimated results", disc: "This is an estimate, not data from your account. Real results depend on creative, offer, and market conditions.", lead: "Before investing in ads, find out roughly what results you can expect." }
    }
  };
  var H1 = { id: "Kalkulator <span class=\"grad\">Performa Iklan</span>", en: "Ad Performance <span class=\"grad\">Calculator</span>" };

  var WI = { rep: 1, cre: 1 }, animNext = true, lastBe = null;
  var root = document.documentElement;
  function lang() { return root.getAttribute("data-lang") === "en" ? "en" : "id"; }
  function T() { return S[lang()]; }
  var $ = function (i) { return document.getElementById(i); };
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function num(v) { var n = parseInt(String(v || "").replace(/\D/g, ""), 10); return isNaN(n) ? 0 : n; }
  function loc() { return lang() === "en" ? "en-US" : "id-ID"; }
  function rp(n) { return "Rp" + Math.round(n).toLocaleString(loc()); }
  function sig(n) { if (n <= 0) return 0; var m = Math.pow(10, Math.max(0, Math.floor(Math.log10(n)) - 1)); return Math.round(n / m) * m; }
  function sig3(n) { if (n <= 0) return 0; var m = Math.pow(10, Math.max(0, Math.floor(Math.log10(n)) - 2)); return Math.round(n / m) * m; }
  function cnt(n) { n = sig3(n); if (n >= 1e6) { var d = lang() === "en" ? "." : ","; var s = (n / 1e6).toFixed(1).replace(/\.0$/, "").replace(".", d); return s + (lang() === "en" ? "M" : " jt"); } return n.toLocaleString(loc()); }
  function rps(n) { return rp(sig(n)); }
  function rng(a, b, f) { var x = f(a), y = f(b); return x === y ? x : x + T().to + y; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function plat() { return document.querySelector("input[name=plat]:checked").value; }
  function objv() { var c = document.querySelector("input[name=obj]:checked"); return c ? c.value : "leads"; }
  function dest() { var c = document.querySelector("input[name=dest]:checked"); return c ? c.value : "wa"; }
  function kind(o, d) {
    if (o === "awareness") return "reach";
    if (o === "traffic") return "click";
    if (d === "wa") return "chat";
    if (d === "store") return "store";
    if (d === "web") return o === "leads" ? "lead" : "click";
    return "click";
  }

  function buildStatic() {
    var t = T(), keep = { ind: $("ind").value, obj: objv(), days: $("days").value }, dv = dest();
    $("ind").innerHTML = Object.keys(t.ind).map(function (k) { return '<option value="' + k + '">' + esc(t.ind[k]) + "</option>"; }).join("");
    $("ind").value = keep.ind || "fnb";
    $("days").innerHTML = ["7", "14", "30"].map(function (n) { return '<option value="' + n + '">' + fmt(t.days, { n: n }) + "</option>"; }).join("");
    $("days").value = keep.days || "14";
    var g = plat() === "google";
    var ov = keep.obj || "leads"; if (g && ov === "awareness") ov = "traffic";
    $("obj").innerHTML = Object.keys(t.obj).map(function (k) { return '<label><input type="radio" name="obj" value="' + k + '"' + (k === ov ? " checked" : "") + (g && k === "awareness" ? " disabled" : "") + "><span>" + esc(t.obj[k]) + "</span></label>"; }).join("");
    [].forEach.call(document.querySelectorAll("input[name=obj]"), function (x) { x.addEventListener("change", function () { animNext = true; render(); }); });
    $("dest").innerHTML = Object.keys(t.dest).map(function (k) { return '<label><input type="radio" name="dest" value="' + k + '"' + (k === dv ? " checked" : "") + "><span>" + esc(t.dest[k]) + "</span></label>"; }).join("");
    [].forEach.call(document.querySelectorAll("input[name=dest]"), function (x) { x.addEventListener("change", render); });
    var st = S.st[lang()];
    [].forEach.call(document.querySelectorAll("[data-i]"), function (el) {
      var k = el.getAttribute("data-i");
      if (k === "h1") el.innerHTML = H1[lang()]; else if (k === "bep") el.innerHTML = esc(st.bep) + ' <span class="opt">' + st.opt + "</span>"; else if (st[k]) el.textContent = st[k];
    });
  }

  function calc() {
    var daily = num($("budget").value), days = +$("days").value, ind = $("ind").value, d = dest(), o = objv(), pf = plat();
    var k = kind(o, d), m = IND[ind] || 1, p = P[pf], sc = {};
    ["k", "t", "o"].forEach(function (s) {
      var budget = daily * days, imp, clk;
      if (p.cost === "cpm") { imp = budget / (p.c[s] * m) * 1000; clk = imp * p.ctr[s]; }
      else { clk = budget / (p.c[s] * m); imp = clk / p.ctr[s]; }
      var res = k === "reach" ? imp / FREQ[s] : k === "click" ? clk : k === "lead" ? clk * LEAD[s] : clk * p.chat[s] * (k === "store" ? .7 : 1);
      sc[s] = { imp: imp, clk: clk, res: res, cpr: res > 0 ? budget / res : 0 };
    });
    if (k !== "reach" && WI.cre !== 1) ["k", "t", "o"].forEach(function (s) { var x = sc[s]; x.clk *= WI.cre; x.res *= WI.cre; x.cpr = x.res > 0 ? daily * days / x.res : 0; });
    /* Lantai tampilan: hasil bawah minimal 3 supaya budget kecil tetap punya estimasi */
    ['clk', 'res'].forEach(function (f) { sc.k[f + 'F'] = Math.max(sc.k[f], 3); sc.t[f + 'F'] = Math.max(sc.t[f], sc.k[f + 'F']); sc.o[f + 'F'] = Math.max(sc.o[f], sc.t[f + 'F']); });
    var conv = (k === "chat" || k === "store" || k === "lead") ? CLOSE[ind] : CLICKBUY[ind];
    return { daily: daily, days: days, budget: daily * days, ind: ind, d: d, o: o, pf: pf, k: k, sc: sc, conv: conv * (k === "reach" ? 1 : WI.rep) };
  }

  function render() {
    var t = T(), r = calc(), res = $("res"), w = [];
    var g = r.pf === "google";
    if ((r.d === "shopee" || r.d === "gofood") && (r.o === "sales" || r.o === "leads")) w.push(fmt(t.w_track, { d: t.dest[r.d] }));
    if (r.o === "sales" && r.d === "web") w.push(t.w_sales);
    if (r.o === "awareness") w.push(t.w_aware);
    if (r.d === "store" && r.o !== "awareness") w.push(t.w_store);
    if (g) w.push(t.w_google);
    $("warn").textContent = w.join(" ");
    var bh = $("bhint");
    if (r.daily && r.daily < MIN_DAILY) { bh.className = "hint err"; bh.textContent = t.minErr; }
    else { bh.className = "hint"; bh.textContent = r.daily ? fmt(t.budgetHint, { t: rp(r.budget), d: r.days }) + (r.daily < 20000 ? t.small : "") : ""; }
    if (r.daily < MIN_DAILY) { res.innerHTML = '<p class="empty">' + t.minBudget + "</p>"; return; }

    var sc = r.sc, uk = r.k, un = t.u[uk], h = "";
    h += '<div class="tiles two">';
    h += tile(t.imp, rng(sc.k.imp, sc.o.imp, cnt), t.impS);
    if (uk !== "reach" && uk !== "click") h += tile(t.clk, rng(sc.k.clkF, sc.o.clkF, cnt), t.clkS);
    h += tile(uk === "reach" ? t.reach : fmt(t.resOf, { u: un }), rng(sc.k.resF, sc.o.resF, cnt), uk === "reach" ? t.reachS : fmt(t.inDays, { d: r.days }) + " (" + t.est + "), " + rng(sc.k.resF / r.days, sc.o.resF / r.days, dayN) + " " + t.perDay);
    h += tile(uk === "reach" ? t.cost1k : fmt(t.cost, { u: un }), uk === "reach" ? rng(sc.o.cpr * 1000, sc.k.cpr * 1000, rps) : rng(sc.o.cpr, sc.k.cpr, rps), t.costS);
    h += "</div>";

    var price = num($("price").value), mg = parseFloat($("margin").value) || 0, lgl = t;
    if (uk !== "reach" && price > 0 && mg > 0) {
      var prof = price * mg / 100, cb = { k: sc.k.cpr / r.conv, t: sc.t.cpr / r.conv, o: sc.o.cpr / r.conv };
      var buy = { k: Math.max(sc.k.resF * r.conv, 1), t: Math.max(sc.t.resF * r.conv, 1), o: Math.max(sc.o.resF * r.conv, 1) };
      var rev = { k: buy.k * price, o: buy.o * price };
      var cls, vk, vals = { c: rng(cb.o, cb.k, rps), p: rps(prof) };
      if (cb.k <= prof) { cls = "v-ok"; vk = "v_ok"; }
      else if (cb.t <= prof) { cls = "v-mid"; vk = "v_mid"; }
      else if (cb.o <= prof) { cls = "v-risk"; vk = "v_risk"; }
      else { cls = "v-bad"; vk = "v_bad"; }
      var be = Math.ceil(r.budget / prof), cv = r.conv;
      var net = function (n) { return (n < 0 ? "-" : "") + rps(Math.abs(n)); };
      var bx = rng(buy.k, buy.o, cnt);
      h += '<div class="hero-be"><small>' + esc(t.bepWord) + "</small><b>" + t.heroL + ' <span class="cnt" data-n="' + be + '">' + be + "</span> " + t.heroU + "</b><em>" + (be > buy.o ? fmt(t.heroN, { n: be, x: bx }) : fmt(t.heroS, { x: bx, b: rp(r.budget) })) + "</em></div>";
      h += '<div class="verdict ' + cls + '"><b>' + t[vk] + "</b><p>" + fmt(t[vk + "_t"], vals) + "</p></div>";
      var max = Math.max(cb.k, prof) * 1.12, pos = function (v) { return Math.min(100, v / max * 100); };
      h += '<div class="bar" role="img" aria-label="' + esc(t.lblBar + ": " + vals.c + ". " + t.lgB + ": " + vals.p) + '"><div class="rng" style="left:' + pos(cb.o) + "%;width:" + Math.max(1.5, pos(cb.k) - pos(cb.o)) + '%"></div><div class="mid" style="left:' + pos(cb.t) + '%"></div><div class="be" style="left:' + pos(prof) + '%"><span>' + t.bepWord + "</span></div></div>";
      h += '<div class="legend"><span>' + t.lgR + "</span><span>" + t.lgM + "</span><span>" + t.lgB + " " + rps(prof) + "</span></div>";
      h += '<table class="scn"><thead><tr>' + t.scH.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>";
      ["k", "t", "o"].forEach(function (s, i) {
        var n = Math.max(sc[s].resF * cv, 1), nt = n * prof - r.budget;
        h += "<tr><td>" + t.sc[i] + "</td><td>" + cnt(n) + "</td><td>" + rps(n * price) + '</td><td class="' + (nt < 0 ? "neg" : "pos") + '">' + net(nt) + "</td></tr>";
      });
      h += "</tbody></table>";
      h += '<div class="tiles" style="margin-top:6px">';
      h += tile(t.profit, rps(prof), t.profitS);
      h += tile(t.cpb, rng(cb.o, cb.k, rps), t.cpbS);
      h += "</div>";
      var seg = function (nm, labels, vals2, cur) { return '<div class="seg">' + labels.map(function (l, i) { return '<label><input type="radio" name="' + nm + '" value="' + vals2[i] + '"' + (vals2[i] === cur ? " checked" : "") + "><span>" + esc(l) + "</span></label>"; }).join("") + "</div>"; };
      h += '<div class="wi"><b>' + t.wiT + '</b><div class="wr"><small>' + t.wiRep + "</small>" + seg("wirep", t.wiRepO, [.7, 1, 1.25], WI.rep) + '</div><div class="wr"><small>' + t.wiCre + "</small>" + seg("wicre", t.wiCreO, [.85, 1, 1.2], WI.cre) + '</div><p class="hint" style="margin:10px 0 0">' + t.wiNote + "</p></div>";
    } else if (uk !== "reach") {
      h += '<p class="empty" style="margin-bottom:16px">' + t.noBep + "</p>";
    }

    var hd = $("handle").value.trim().slice(0, 60);
    var plN = { meta: "Meta Ads", tiktok: "TikTok Ads", google: "Google Ads" }[r.pf];
    var L = lang() === "en"
      ? { hi: "Hi apink, I tried the ad performance calculator. Here are my inputs:", pl: "Platform", i: "Industry", b: "Daily budget", d: "Duration", tb: "Total budget", de: "Goal", o: "Objective", pr: "Average price", mg: "Gross margin", rs: "Estimated results", by: "Estimated buyers", cp: "Ad cost per buyer", ac: "My account", nd: "Needs and challenges", end: "Please help with a mini audit of my account.", dd: " days" }
      : { hi: "Halo apink, saya sudah coba kalkulator performa iklan. Ini data yang saya isi:", pl: "Platform", i: "Industri", b: "Budget per hari", d: "Durasi", tb: "Total budget", de: "Tujuan", o: "Objective", pr: "Harga jual rata-rata", mg: "Untung kotor", rs: "Perkiraan hasil", by: "Perkiraan pembeli", cp: "Biaya iklan per pembeli", ac: "Akun saya", nd: "Kebutuhan dan kendala", end: "Mohon bantu audit mini akun saya.", dd: " hari" };
    var ln = [L.hi, "", L.pl + ": " + plN, L.i + ": " + t.ind[r.ind], L.b + ": " + rp(r.daily), L.d + ": " + r.days + L.dd, L.tb + ": " + rp(r.budget), L.de + ": " + t.dest[r.d], L.o + ": " + t.obj[r.o]];
    var pv = num($("price").value), mv = parseFloat($("margin").value) || 0;
    if (pv > 0 && mv > 0) { ln.push(L.pr + ": " + rp(pv)); ln.push(L.mg + ": " + mv + "%"); }
    if (uk !== "reach") ln.push(L.rs + " (" + un + "): " + rng(sc.k.resF, sc.o.resF, cnt));
    if (uk !== "reach" && pv > 0 && mv > 0) {
      var cv = r.conv;
      ln.push(L.by + ": " + rng(Math.max(sc.k.resF * cv, 1), Math.max(sc.o.resF * cv, 1), cnt));
      ln.push(L.cp + ": " + rng(sc.o.cpr / cv, sc.k.cpr / cv, rps));
    }
    var nd0 = $("need").value.trim();
    if (hd || nd0) ln.push("");
    if (hd) ln.push(L.ac + ": " + hd);
    var nd = $("need").value.trim().slice(0, 500);
    if (nd) ln.push(L.nd + ": " + nd);
    ln.push("", L.end);
    var msg = ln.join("\n");
    if (uk !== "reach") h += '<div class="hook"><b>' + t.hookT + "</b><p>" + t.hookP + "</p></div>";
    h += '<a class="btn btn-primary btn-block" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + WA + "?text=" + encodeURIComponent(msg) + '">' + t.cta + "</a>";

    var rows = ["k", "t", "o"].map(function (s, i) {
      var c = P[r.pf].c[s] * (IND[r.ind] || 1);
      return "<tr><td>" + t.sc[i] + "</td><td>" + (P[r.pf].cost === "cpm" ? t.cpm : t.cpc) + " " + rp(c) + "</td><td>" + (P[r.pf].ctr[s] * 100).toFixed(1).replace(".", lang() === "en" ? "." : ",") + "%</td><td>" + Math.round(P[r.pf].chat[s] * 100) + "%</td></tr>";
    }).join("");
    h += '<details class="src"><summary>' + t.srcT + "</summary><ul><li>" + t.s1 + "</li><li>" + t.s2 + "</li><li>" + t.s3 + "</li></ul><table><thead><tr>" + t.th.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" + rows + "</tbody></table></details>";
    var an = animNext; animNext = false;
    res.className = an ? "an" : "";
    res.innerHTML = h;
    var cn = res.querySelector(".cnt");
    if (cn && an && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      var to = +cn.getAttribute("data-n"), t0 = null;
      var st = function (ts) { if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / 700); cn.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(st); };
      cn.textContent = "0"; requestAnimationFrame(st);
    }
  }
  function dayN(n) { return n < 10 ? (Math.round(n * 10) / 10).toLocaleString(loc()) : Math.round(n).toLocaleString(loc()); }
  function tile(a, b, c, x) { return '<div class="tile-s' + (x ? " " + x : "") + '"><small>' + esc(a) + "</small><b>" + b + "</b><em>" + esc(c) + "</em></div>"; }

  function money(el) { var n = num(el.value); el.value = n ? n.toLocaleString("id-ID") : ""; }
  function onPlat() { buildStatic(); render(); }
  [].forEach.call(document.querySelectorAll("input[name=plat]"), function (x) { x.addEventListener("change", onPlat); });
  ["budget", "price"].forEach(function (i) { $(i).addEventListener("input", function () { money($(i)); render(); }); });
  ["days", "ind", "margin", "handle", "need"].forEach(function (i) { $(i).addEventListener("input", render); });
  $("res").addEventListener("change", function (e) {
    var n = e.target.name; if (n !== "wirep" && n !== "wicre") return;
    WI[n === "wirep" ? "rep" : "cre"] = parseFloat(e.target.value); render();
  });
  /* Event tombol WhatsApp: Meta Pixel (Contact) dan Google tag */
  $("res").addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.btn-primary"); if (!a) return;
    var d = { content_name: "calc_whatsapp", platform: plat(), objective: objv(), daily_budget: num($("budget").value), lang: lang() };
    try { if (window.fbq) fbq("track", "Contact", d); } catch (_) {}
    try { if (window.gtag) gtag("event", "click_whatsapp", d); } catch (_) {}
  });
  var bs = $("bslide");
  function slideFill() { var v = Math.min(+bs.max, Math.max(+bs.min, num($("budget").value) || +bs.min)); bs.value = v; bs.style.setProperty("--p", ((v - bs.min) / (bs.max - bs.min) * 100) + "%"); }
  bs.addEventListener("input", function () { $("budget").value = (+bs.value).toLocaleString("id-ID"); slideFill(); render(); });
  $("budget").addEventListener("input", slideFill);
  [].forEach.call(document.querySelectorAll("input[name=plat],input[name=dest]"), function (x) { x.addEventListener("change", function () { animNext = true; }); });
  $("f").addEventListener("submit", function (e) { e.preventDefault(); });
  new MutationObserver(function () { buildStatic(); render(); }).observe(root, { attributes: true, attributeFilter: ["data-lang"] });
  slideFill(); buildStatic(); render();
})();
