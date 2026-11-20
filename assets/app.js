/* apink. : bahasa (ID/EN), reveal, lightbox, video ringan */
(function () {
  "use strict";
  var EN = {"cat.creative":"Creative","hl.1":"Premium Visual Assets","cat.video":"Video","hl.2":"Storytelling Video","cat.social":"Social Media","hl.3":"@paxel.co · 123K followers","hl.4":"Illustration &amp; Graphic Design","cat.digital":"Digital Marketing","hl.5":"Infinix Flagship Campaign","hl.6":"@infinixid · 1.6M followers","stat.1":"Experience since 2011","stat.2.v":"2M+","stat.2":"Paxel app installs","stat.3.v":"IDR 5.5B","stat.3":"Annual digital ads budget","stat.4.v":"10K+","stat.4":"Infinix units sold within minutes","home.h1":"Elevating Brands through Data-Driven Strategy &amp; <span class=\"grad\">High-End AI Visuals</span>.","home.lead":"I am Apink, Saprilido Jaya. With over 15 years of experience and a Master of Management degree, I bridge creative visual arts and strategic business growth, helping brands stand out with hyper-realistic generative AI and precision marketing.","wa.default":"https://wa.me/6281908775817?text=Hi%2C%20I%27m%20interested%20in%20your%20services.","hero.wa":"Chat on WhatsApp","hero.work":"View Work","chip.exp":"experience","hl.title":"Selected Work","hl.all":"See all work","ig.p":"Follow my latest work and updates on Instagram.","ig.count":"9.6K followers","ig.btn":"Follow @apink.ok","alt.igprofile":"Instagram profile view of {h}","alt.igfeed":"Sample feed post from {h}","brands.title":"Worked with","title.home":"apink | Strategic Brand & AI Creative Director","desc.home":"Marketing Management, Social Media, Digital Marketing, Creative Branding, and High-End AI Visual Production services in Jabodetabek.","nav.work":"Work","nav.services":"Services","nav.about":"About","skip":"Skip to content","aria.home":"apink, back to home","aria.menu":"Main menu","aria.lang":"Choose language","cta.title":"Ready to take your brand to the <span class=\"grad\">next level</span>?","cta.wa":"Chat on WhatsApp","aria.foot":"Footer links","foot.copy":"© 2026. All rights reserved.","aria.wa":"Chat on WhatsApp","alt.creative":"Creative visual work {n}","social.0":"9.6K followers","social.visit":"Visit","social.1":"123K followers","social.2":"31.2K followers","social.3":"1.6M followers","social.4":"24.7K followers","social.5":"3.5K followers","aria.play":"Play video","vid.0.t":"Storytelling Video","vid.0.d":"Brand awareness campaign.","vid.1.t":"Storytelling Video","vid.1.d":"Brand presence campaign.","vid.2.t":"Corporate Production","vid.2.d":"Key feature highlights.","vid.3.t":"SME's Partnership Storytelling","vid.3.d":"Value proposition and partnership strategies.","vid.4.t":"Product Review","vid.4.d":"Infinix Zero 5 review by media buying detik.com.","vid.5.t":"Product Commercial","vid.5.d":"Product commercial video for Infinix Hot 4 Pro.","dig.0.a":"Paxel Google Ads campaign screenshot","dig.0.t":"Performance Scaling","dig.0.d":"Budget management & ROI optimization.","dig.1.a":"Paxel Meta Ads campaign screenshot","dig.1.t":"Brand Positioning","dig.1.d":"Concept execution for logistics ecosystems.","dig.2.a":"Infinix Google Ads campaign screenshot","dig.2.t":"Flagship Campaign","dig.2.d":"Top selling strategy for Infinix Zero 5 launching.","dig.3.a":"Infinix Meta Ads campaign screenshot","dig.3.t":"Campaign Optimization","dig.3.d":"Conversion improvements for Hot 4 / Hot 4 Pro product.","work.h1":"Digital Showcase &amp; Impactful <span class=\"grad\">Case Studies</span>.","work.lead":"Combining 15+ years of industry expertise with the power of generative technology. Explore a showcase of strategic marketing, premium visuals, and commercial productions.","aria.sections":"Page sections","sec.creative":"Creative","sec.creative.p":"Premium visual assets crafted through hybrid hyper-realism, 3D details, illustration, and graphic design.","sec.social":"Social Media","sec.social.p":"Managed Instagram accounts with strategic content growth, high-engagement community building, and creative brand storytelling.","sec.video":"Video","sec.video.p":"Commercial and corporate video productions from previous roles.","sec.digital":"Digital Marketing","sec.digital.p":"Data-driven performance marketing strategies and measurable growth through efficient budget optimization.","title.work":"Work - apink | Strategic Brand & AI Creative Director","desc.work":"apink's work: premium AI-powered creative visuals, social media, video, and measurable digital marketing results.","aria.zoom":"Image preview","aria.close":"Close","cap.1":"Creative &amp; Social Media","cap.1.d":"Creative direction, social media, and community growth driving impact for brands and SMEs.","cap.2":"Fractional Brand Strategy","cap.2.d":"Comprehensive digital marketing audits, market positioning, and performance-driven campaigns.","cap.3":"Generative AI Visual &amp; Video","cap.3.d":"Producing premium social media assets: from hyper-realistic assets to cinematic video animations.","cap.4":"Web &amp; Digital Setup","cap.4.d":"Building functional digital infrastructure, from landing pages to complex tool integrations.","pk.0.b0":"High-quality visual asset production using cutting-edge AI technology.","pk.0.b1":"Persuasive copywriting focused on increasing sales conversions.","pk.0.n":"Creative Asset","pk.0.s":"AI/Non-AI + Copywriting","pk.from":"Starting at","pk.0.wa":"https://wa.me/6281908775817?text=Hi%2C%20I%27m%20interested%20in%20the%20Creative%20Asset%20package.","pk.ask":"Ask about this package","pk.1.b0":"Cinematic short-form video production (Shorts/Reels/TikTok) powered by AI.","pk.1.b1":"Professional editing complete with licensed music and engaging subtitles.","pk.1.b2":"Premium looping video for live shopping on TikTok or Shopee.","pk.1.n":"Video Asset","pk.1.s":"AI video or Live Background","pk.1.wa":"https://wa.me/6281908775817?text=Hi%2C%20I%27m%20interested%20in%20the%20Video%20Asset%20package.","pk.2.b0":"Premium feed content designs every month with a modern visual style.","pk.2.b1":"Includes hashtag research, caption copywriting, and content scheduling.","pk.2.n":"Social Media Management","pk.2.s":"Includes video & creative assets","pk.2.wa":"https://wa.me/6281908775817?text=Hi%2C%20I%27m%20interested%20in%20the%20Social%20Media%20Management%20package.","pk.3.b0":"From-scratch Meta Ads or Google Ads campaign setup for maximum ROI.","pk.3.b1":"Premium video & creative assets crafted specifically for promotional campaigns.","pk.3.n":"Digital Marketing","pk.3.s":"Meta Ads or Google Ads + creative assets","pk.3.wa":"https://wa.me/6281908775817?text=Hi%2C%20I%27m%20interested%20in%20the%20Digital%20Marketing%20package.","pk.4.b0":"Integrated social media setup and SEO-optimized landing page development.","pk.4.b1":"End-to-end ad setup and management for e-commerce performance.","pk.4.n":"Online Shop ALL IN","pk.4.s":"Social media + landing page + SEO + ads","pk.4.wa":"https://wa.me/6281908775817?text=Hi%2C%20I%27m%20interested%20in%20the%20Online%20Shop%20ALL%20IN%20package.","pk.5.b0":"Integrated marketing strategy across social media, landing page, and ads.","pk.5.b1":"Daily content management and continuous creative asset optimization.","pk.best":"Most complete","pk.5.n":"Marketing ALL IN","pk.5.s":"Social media + web SEO + ads + assets","pk.5.wa":"https://wa.me/6281908775817?text=Hi%2C%20I%27m%20interested%20in%20the%20Marketing%20ALL%20IN%20package.","svc.h1":"Strategic Investment for <span class=\"grad\">Scalable Brand Growth</span>.","svc.lead":"Expert marketing solutions with flexible pricing to suit your needs.","cap.title":"Capabilities","rate.title":"Rate Card","rate.n1":"*Flexible pricing available based on project scope.","rate.n2":"*Contact us for custom packages.","title.services":"Services - apink | Strategic Brand & AI Creative Director","desc.services":"apink's services and rate card: creative assets, AI video, social media, Meta Ads, Google Ads, and all-in marketing packages.","exp.0.b0":"Built Meta Ads dashboard identifying high-cost ads.","exp.0.b1":"Established clean source tracking across ymd.co.id pixels and GTM.","exp.0.b2":"Created Raya 2027 campaign ideation into executions with 12-week content.","exp.0.co":"YMD.IDN | Adeva | Lenka | Modest Fashion","exp.1.b0":"Delivered 15% growth, scaling platform to 2M+ installs &amp; 20M+ shipments.","exp.1.b1":"Managed IDR 5.5B annual ads budget with high efficiency.","exp.1.b2":"Contributed directly to annual revenue exceeding IDR 100B.","exp.1.co":"Paxel | Logistics &amp; e-Commerce App","exp.2.b0":"Launched 4 series product ($20K budget), selling 10K+ units in minutes.","exp.2.b1":"Managed $180K annual budget, driving above-average CTR (2.7%-5.7%).","exp.2.b2":"Generated over 100K impressions via digital and PR.","exp.2.co":"Infinix | Smartphone","exp.3.b0":"Developed and directed the company's creative vision and concepts.","exp.3.b1":"Managed creative briefs and client requirements, strategically aligned.","exp.3.co":"JNE | Logistics","exp.4.b0":"Led end-to-end creative visions and full-lifecycle campaigns.","exp.4.b1":"Integrated daily advertising content across 28 regional newspapers.","exp.4.co":"Kompas Gramedia &amp; Seputar Indonesia","cert.0":"Google AI Professional Certificate","cert.btn":"View Credential","alt.cert":"Certificate: {name}","cert.1":"Google Digital Marketing &amp; E-commerce","cert.2":"Meta: Data Analytic Method for Marketing","cert.3":"Adobe: Generative AI Content Creation","cert.4":"University of London: Fundamentals of Marketing Strategy","cert.5":"Arizona State University: Innovation","cert.6":"Ministry of Culture Illustration Contest","cert.7":"Universitas Terbuka: Building a Strong Personal Brand","about.h1":"I am Apink, Saprilido Jaya. Bridging <span class=\"grad\">visual arts</span> and business growth.","about.lead":"With over 15 years of experience and a Master of Management degree, I help brands stand out with hyper-realistic generative AI and precision marketing. My journey spans national media creative teams, logistics, smartphones, and fashion.","fact.3":"Brand, social media, digital marketing, AI visuals","exp.title":"Professional Track Record","cert.title":"Certifications &amp; Awards","cert.lead":"Strategic and creative expertise validated through global industry-standard certifications.","title.about":"About - apink | Strategic Brand & AI Creative Director","desc.about":"About Saprilido Jaya (apink): 15+ years in brand, creative, and digital marketing, with a professional track record and certifications."};
  var root = document.documentElement;

  /* ---------- Footer (satu tempat untuk semua halaman; versi Inggris ada di EN["foot.copy"]) ---------- */
  var foot = document.querySelector("footer.foot");
  if (foot) foot.innerHTML = '<b>apink<span>.</span></b><p data-t="foot.copy">© 2026. Semua hak cipta dilindungi.</p>';

  /* ---------- Bahasa ---------- */
  var textEls = [].slice.call(document.querySelectorAll("[data-t]"));
  var attrEls = [].slice.call(document.querySelectorAll("[data-ta]"));
  textEls.forEach(function (el) { el._id = el.innerHTML; });
  attrEls.forEach(function (el) {
    el._ida = {};
    el.getAttribute("data-ta").split("|").forEach(function (pair) {
      var a = pair.split(":")[0];
      el._ida[a] = el.getAttribute(a);
    });
  });

  function fill(str, el) {
    return str.replace(/\{(\w+)\}/g, function (m, k) {
      return el.dataset[k] !== undefined ? el.dataset[k] : m;
    });
  }

  /* Lama pengalaman, dihitung sejak lulus 26 Maret 2011 dan diperbarui otomatis setiap hari */
  var expEls = [].slice.call(document.querySelectorAll("[data-exp]"));
  function expText(en) {
    var n = new Date(), y = n.getFullYear() - 2011, m = n.getMonth() - 2, d = n.getDate() - 26;
    if (d < 0) { m--; d += new Date(n.getFullYear(), n.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    return en ? y + "y " + m + "m " + d + "d" : y + "th " + m + "bln " + d + "hr";
  }

  function apply(lang) {
    var en = lang === "en";
    expEls.forEach(function (el) { el.textContent = expText(en); });
    root.lang = en ? "en" : "id";
    root.setAttribute("data-lang", en ? "en" : "id");
    textEls.forEach(function (el) {
      var s = EN[el.getAttribute("data-t")];
      el.innerHTML = en && s != null ? fill(s, el) : el._id;
    });
    attrEls.forEach(function (el) {
      el.getAttribute("data-ta").split("|").forEach(function (pair) {
        var p = pair.split(":"), a = p[0], s = EN[p[1]];
        el.setAttribute(a, en && s != null ? fill(s, el) : el._ida[a]);
      });
    });
    [].forEach.call(document.querySelectorAll(".lang button"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set") === (en ? "en" : "id") ? "true" : "false");
    });
    root.classList.add("i18n-ready");
  }

  function save(lang) { try { localStorage.setItem("apink-lang", lang); } catch (e) {} }

  var start = root.getAttribute("data-lang") === "en" ? "en" : "id";
  apply(start);

  [].forEach.call(document.querySelectorAll(".lang button"), function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-set");
      apply(l);
      save(l);
    });
  });

  /* ---------- Muncul saat scroll ---------- */
  var items = [].slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Tumpukan kartu hero: kartu teratas dilempar, kartu lain maju, kartu baru muncul dari belakang ---------- */
  (function () {
    var wrap = document.querySelector("[data-deck]");
    if (!wrap) return;
    var order = [].slice.call(wrap.querySelectorAll(".tile"));
    if (order.length < 5) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var visible = true, timer;
    function jitter(c) { c.style.setProperty("--j", (Math.random() * 5 - 2.5).toFixed(1) + "deg"); }
    function place() {
      order.forEach(function (c, i) {
        c.setAttribute("data-slot", i < 3 ? String(i) : "h");
        if (i < 3) jitter(c);
      });
    }
    function tick() {
      var front = order.shift();
      front.classList.add("out");
      place();
      setTimeout(function () {
        front.classList.add("snap");
        front.classList.remove("out");
        front.setAttribute("data-slot", "h");
        jitter(front);
        var hidden = order.slice(3);
        hidden.splice(1 + Math.floor(Math.random() * hidden.length), 0, front);
        order = order.slice(0, 3).concat(hidden);
        void front.offsetWidth;
        front.classList.remove("snap");
      }, 900);
    }
    function next() {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (visible && !document.hidden) tick();
        next();
      }, 3000 + Math.random() * 2000);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(wrap);
    }
    next();
  })();

  /* ---------- Gambar gagal dimuat: sembunyikan, latar gradasi tetap ---------- */
  [].forEach.call(document.querySelectorAll("img"), function (img) {
    img.addEventListener("error", function () { img.style.visibility = "hidden"; });
  });

  /* ---------- Video YouTube ringan (dimuat saat diklik) ---------- */
  [].forEach.call(document.querySelectorAll(".yt[data-yt]"), function (wrap) {
    var btn = wrap.querySelector(".yt-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + wrap.getAttribute("data-yt") + "?autoplay=1&rel=0";
      f.title = wrap.getAttribute("data-title") || "Video";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      wrap.appendChild(f);
      btn.remove();
    });
  });

  /* ---------- Lightbox ---------- */
  var box = document.getElementById("lightbox");
  if (box && typeof box.showModal === "function") {
    var big = box.querySelector("img");
    document.addEventListener("click", function (e) {
      var z = e.target.closest && e.target.closest("img.zoomable");
      if (z) {
        big.src = z.currentSrc || z.src;
        big.alt = z.alt || "";
        box.showModal();
        return;
      }
      if (e.target === box || (e.target.closest && e.target.closest("#lightbox button"))) box.close();
    });
  }
})();
