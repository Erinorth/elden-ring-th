(function () {
  "use strict";

  var D = window.ER_DATA;
  var STAT_NAMES = ["Vigor", "Mind", "Endurance", "Strength", "Dexterity", "Intelligence", "Faith", "Arcane"];
  var STAT_MAX = 16;
  var STORAGE_KEY = "er-th-bosses";
  var QUEST_KEY = "er-th-quests";
  var REQ_LABELS = ["STR", "DEX", "INT", "FTH", "ARC"];

  /* สร้าง element แบบปลอดภัย (ใช้ textContent ไม่ใช้ innerHTML) */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (attrs[k] === null || attrs[k] === undefined) return;
      if (k === "text") node.textContent = attrs[k];
      else if (k === "class") node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function mount(id, nodes) {
    var root = document.getElementById(id);
    root.replaceChildren.apply(root, nodes);
  }

  /* ---------- ส่วนแสดงผลแบบคงที่ ---------- */
  function renderStatic() {
    document.getElementById("story").textContent = D.overview.story;

    mount("facts", D.overview.facts.map(function (f) {
      return el("div", { class: "fact" }, [el("dt", { text: f.label }), el("dd", { text: f.value })]);
    }));

    mount("ps5-list", D.ps5.map(function (p) {
      return el("article", { class: "card" }, [
        el("span", { class: "card-icon", text: p.icon, "aria-hidden": "true" }),
        el("h3", { text: p.title }),
        el("p", { text: p.text })
      ]);
    }));

    mount("controls-list", D.controls.map(function (c) {
      return el("li", {}, [el("kbd", { text: c.btn }), el("span", { text: c.action })]);
    }));

    mount("stats-list", D.stats.map(function (s) {
      return el("article", { class: "stat" }, [
        el("h3", {}, [el("span", { text: s.th }), el("small", { text: s.name })]),
        el("p", { text: s.desc })
      ]);
    }));

    mount("endings-list", D.endings.map(function (e) {
      return el("details", { class: "ending" }, [
        el("summary", {}, [el("strong", { text: e.th }), el("small", { text: e.name })]),
        el("p", { text: e.how })
      ]);
    }));

    mount("dlc-list", D.dlc.facts.map(function (t) { return el("li", { text: t }); }));

    mount("related-list", D.related.map(function (r) {
      return el("aside", { class: "card" }, [el("h3", { text: r.name }), el("p", { text: r.text })]);
    }));

    mount("tips-list", D.tips.map(function (t) {
      return el("li", {}, [el("h3", { text: t.title }), el("p", { text: t.text })]);
    }));
  }

  /* ---------- คลาส ---------- */
  function renderClassDetail(cls) {
    var bars = STAT_NAMES.map(function (name, i) {
      var v = cls.s[i];
      var fill = el("span", { class: "bar-fill" });
      fill.style.transform = "scaleX(" + Math.min(v / STAT_MAX, 1) + ")";
      return el("div", { class: "bar-row" }, [
        el("span", { class: "bar-label", text: name }),
        el("span", { class: "bar" }, [fill]),
        el("span", { class: "bar-val", text: String(v) })
      ]);
    });
    mount("class-detail", [
      el("p", { class: "eyebrow", text: "เลเวลเริ่มต้น " + cls.lv }),
      el("h3", { text: cls.th }),
      el("p", { class: "class-en", text: cls.name }),
      el("p", { text: cls.note })
    ].concat(bars));
  }

  function renderClasses() {
    var buttons = D.classes.map(function (cls, i) {
      var b = el("button", { type: "button", role: "tab", class: "class-btn", "aria-selected": i === 0 ? "true" : "false", "data-search": cls.name + " " + cls.th }, [
        el("span", { text: cls.th }),
        el("small", { text: "Lv " + cls.lv })
      ]);
      b.addEventListener("click", function () {
        document.querySelectorAll(".class-btn").forEach(function (x) { x.setAttribute("aria-selected", "false"); });
        b.setAttribute("aria-selected", "true");
        renderClassDetail(cls);
      });
      return b;
    });
    mount("class-list", buttons);
    renderClassDetail(D.classes[0]);
  }

  /* ---------- อาวุธ ---------- */
  var weaponFilter = "all";

  function renderWeapons() {
    var types = D.weaponTypes;
    var chips = [el("button", { type: "button", class: "chip is-on", "data-wtype": "all", text: "ทั้งหมด" })].concat(
      Object.keys(types).map(function (k) { return el("button", { type: "button", class: "chip", "data-wtype": k, text: types[k] }); })
    );
    mount("weapon-filters", chips);

    mount("weapon-list", D.weapons.map(function (w) {
      var reqs = REQ_LABELS.map(function (label, i) {
        var v = w.req[i];
        return el("span", { class: "req" + (v ? "" : " req-none") }, [el("small", { text: label }), el("b", { text: v ? String(v) : "–" })]);
      });
      return el("article", { class: "weapon", "data-wtype": w.type, "data-search": [w.name, w.th, types[w.type], w.where, w.note].join(" ") }, [
        el("div", { class: "weapon-head" }, [el("h3", { text: w.th }), el("span", { class: "tag", text: types[w.type] })]),
        el("p", { class: "weapon-en", text: w.name }),
        el("div", { class: "reqs" }, reqs),
        el("p", { class: "weapon-note", text: w.note }),
        el("p", { class: "where" }, [el("span", { text: "ได้จาก: " }), document.createTextNode(w.where)])
      ]);
    }));
  }

  /* ---------- ไอเทม ทาลิสแมน Spirit Ash เวท ---------- */
  function infoCard(title, en, lines) {
    return el("article", { class: "card" }, [el("h3", { text: title }), el("p", { class: "card-en", text: en })].concat(
      lines.map(function (t) { return el("p", { text: t }); })
    ));
  }

  function renderGear() {
    mount("item-list", D.items.map(function (it) {
      return el("tr", {}, [
        el("td", {}, [el("strong", { text: it.th }), el("small", { text: it.name })]),
        el("td", { text: it.where }),
        el("td", { text: it.use })
      ]);
    }));
    mount("talisman-list", D.talismans.map(function (t) { return infoCard(t.th, t.name, [t.effect, "ได้จาก: " + t.where]); }));
    mount("spirit-list", D.spiritAshes.map(function (t) { return infoCard(t.th, t.name, [t.note, "ได้จาก: " + t.where]); }));

    function spellLi(sp) {
      return el("li", {}, [
        el("div", { class: "spell-head" }, [el("strong", { text: sp.th }), el("small", { text: sp.name })]),
        el("p", { text: sp.note }),
        el("p", { class: "where", text: "ได้จาก: " + sp.where })
      ]);
    }
    mount("sorcery-list", D.spells.filter(function (x) { return x.kind === "sorcery"; }).map(spellLi));
    mount("incant-list", D.spells.filter(function (x) { return x.kind === "incant"; }).map(spellLi));
  }

  /* ---------- เควส NPC ---------- */
  function renderQuests() {
    var done = loadList(QUEST_KEY);
    mount("quest-list", D.quests.map(function (q) {
      var counter = el("span", { class: "quest-count" });
      function refresh() {
        var cur = loadList(QUEST_KEY);
        var n = q.steps.filter(function (_, i) { return cur.indexOf(q.id + ":" + i) !== -1; }).length;
        counter.textContent = n + "/" + q.steps.length;
        counter.classList.toggle("is-full", n === q.steps.length);
      }
      var steps = q.steps.map(function (text, i) {
        var key = q.id + ":" + i;
        var box = el("input", { type: "checkbox" });
        box.checked = done.indexOf(key) !== -1;
        box.addEventListener("change", function () {
          var cur = loadList(QUEST_KEY).filter(function (x) { return x !== key; });
          saveList(QUEST_KEY, box.checked ? cur.concat(key) : cur);
          refresh();
        });
        return el("li", {}, [el("label", {}, [box, el("span", { text: text })])]);
      });
      refresh();
      return el("details", { class: "quest", "data-search": [q.name, q.th, q.reward].concat(q.steps).join(" ") }, [
        el("summary", {}, [
          el("span", { class: "quest-title" }, [el("strong", { text: q.th }), el("small", { text: q.name })]),
          counter
        ]),
        el("p", { class: "quest-reward", text: "รางวัล: " + q.reward }),
        el("ol", { class: "quest-steps" }, steps)
      ]);
    }));
  }

  /* ---------- พื้นที่ ---------- */
  var regionFilter = "all";

  function renderRegions() {
    mount("regions-list", D.regions.map(function (r) {
      var li = el("li", { class: "region", "data-area": r.area, "data-search": r.name + " " + r.th + " " + r.desc }, [
        el("div", { class: "region-head" }, [
          el("h3", { text: r.th }),
          el("span", { class: "lv" + (r.area === "dlc" ? " lv-dlc" : ""), text: r.area === "dlc" ? "DLC" : "Lv " + r.lv })
        ]),
        el("p", { class: "region-en", text: r.name }),
        el("p", { text: r.desc })
      ]);
      return li;
    }));
  }

  /* ---------- บอส + localStorage ---------- */
  var bossFilter = "all";

  function loadList(key) {
    try {
      var parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed.filter(function (x) { return typeof x === "string"; }) : [];
    } catch (e) {
      return [];
    }
  }

  function saveList(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) { /* โหมดส่วนตัวอาจบันทึกไม่ได้ */ }
  }

  function loadDone() { return loadList(STORAGE_KEY); }
  function saveDone(list) { saveList(STORAGE_KEY, list); }

  function updateProgress() {
    var done = loadDone();
    var total = D.bosses.length;
    var count = D.bosses.filter(function (b) { return done.indexOf(b.id) !== -1; }).length;
    document.getElementById("boss-bar").style.transform = "scaleX(" + count / total + ")";
    document.getElementById("boss-count").textContent = "ปราบแล้ว " + count + " / " + total;
  }

  var TAG_LABEL = { shard: "Shardbearer", main: "เส้นเรื่องหลัก", optional: "บอสลับ", dlc: "DLC" };

  function renderBosses() {
    var done = loadDone();
    mount("boss-list", D.bosses.map(function (b) {
      var box = el("input", { type: "checkbox", id: "b-" + b.id });
      box.checked = done.indexOf(b.id) !== -1;
      box.addEventListener("change", function () {
        var cur = loadDone().filter(function (x) { return x !== b.id; });
        saveDone(box.checked ? cur.concat(b.id) : cur);
        li.classList.toggle("is-done", box.checked);
        updateProgress();
      });
      var li = el("li", { class: "boss" + (box.checked ? " is-done" : ""), "data-tag": b.tag, "data-search": b.name + " " + b.th + " " + b.where }, [
        el("label", { class: "boss-check", for: "b-" + b.id }, [box, el("span", { class: "tick", "aria-hidden": "true" })]),
        el("div", { class: "boss-body" }, [
          el("div", { class: "boss-head" }, [
            el("h3", { text: b.th }),
            el("span", { class: "tag tag-" + b.tag, text: TAG_LABEL[b.tag] })
          ]),
          el("p", { class: "boss-meta", text: b.name + " · " + b.where }),
          el("p", { class: "boss-tip", text: b.tip })
        ])
      ]);
      return li;
    }));
    updateProgress();
  }

  /* ---------- ตัวกรองและค้นหา ---------- */
  function setupChips(groupId, attr, onPick) {
    var group = document.getElementById(groupId);
    group.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button");
      if (!btn) return;
      group.querySelectorAll("button").forEach(function (x) { x.classList.toggle("is-on", x === btn); });
      onPick(btn.getAttribute(attr));
      applyFilters();
    });
  }

  function applyFilters() {
    var q = document.getElementById("search").value.trim().toLowerCase();
    var anyVisible = false;

    function check(node, extraOk) {
      var text = (node.getAttribute("data-search") || node.textContent).toLowerCase();
      var show = extraOk && (!q || text.indexOf(q) !== -1);
      node.hidden = !show;
      if (show) anyVisible = true;
      return show;
    }

    document.querySelectorAll(".region").forEach(function (n) {
      check(n, regionFilter === "all" || n.getAttribute("data-area") === regionFilter);
    });
    document.querySelectorAll(".boss").forEach(function (n) {
      check(n, bossFilter === "all" || n.getAttribute("data-tag") === bossFilter);
    });
    document.querySelectorAll(".weapon").forEach(function (n) {
      check(n, weaponFilter === "all" || n.getAttribute("data-wtype") === weaponFilter);
    });
    document.querySelectorAll(".mat-row, .rune-item").forEach(function (n) { check(n, true); });

    // ระหว่างค้นหา ซ่อน section ที่ไม่มีผลลัพธ์ เพื่อให้หาเจอเร็ว
    document.querySelectorAll(".block").forEach(function (sec) {
      if (!q) { sec.hidden = false; return; }
      var items = sec.querySelectorAll(".region, .boss, .weapon, .class-btn, .stat, .card, .controls li, .ending, .tips li, .dlc li, .fact, .itable tbody tr, .spells li, .quest, .chapter, .build, .mat-row, .rune-item");
      var hit = false;
      items.forEach(function (n) {
        var isFiltered = n.classList.contains("region") || n.classList.contains("boss") || n.classList.contains("weapon") || n.classList.contains("mat-row") || n.classList.contains("rune-item");
        if (isFiltered) { if (!n.hidden) hit = true; return; }
        var match = (n.getAttribute("data-search") || n.textContent).toLowerCase().indexOf(q) !== -1;
        if (match) hit = true;
      });
      sec.hidden = !hit;
    });

    var anySection = Array.prototype.some.call(document.querySelectorAll(".block"), function (s) { return !s.hidden; });
    document.getElementById("no-results").hidden = anySection || (anyVisible && !q);
  }

  /* ---------- ไฮไลต์แท็บตามตำแหน่งเลื่อน ---------- */
  function setupScrollSpy() {
    var nav = document.querySelector(".tabs");
    var links = nav.querySelectorAll("a");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + entry.target.id;
          a.classList.toggle("is-on", on);
          if (on) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".block").forEach(function (s) { observer.observe(s); });
  }

  /* ให้ไฟล์ features.js ใช้ helper ร่วมกัน */
  window.ER_UI = { el: el, mount: mount, loadList: loadList, saveList: saveList, STAT_NAMES: STAT_NAMES, applyFilters: function () { applyFilters(); } };

  function init() {
    renderStatic();
    renderClasses();
    renderWeapons();
    renderGear();
    renderQuests();
    renderRegions();
    renderBosses();
    setupChips("region-filters", "data-area", function (v) { regionFilter = v; });
    setupChips("boss-filters", "data-tag", function (v) { bossFilter = v; });
    setupChips("weapon-filters", "data-wtype", function (v) { weaponFilter = v; });
    document.getElementById("search").addEventListener("input", applyFilters);
    document.getElementById("boss-reset").addEventListener("click", function () {
      saveDone([]);
      renderBosses();
      applyFilters();
    });
    setupScrollSpy();
  }

  init();
})();
