/* Walkthrough 100% และ Build ตัวละคร */
(function () {
  "use strict";

  var D = window.ER_DATA;
  var U = window.ER_UI;
  var el = U.el;
  var WALK_KEY = "er-th-walk";
  var TYPE_LABEL = { r: "เส้นทาง", b: "บอส", i: "ไอเทม", q: "เควส", w: "ระวังพลาด" };
  var MAX_STAT = 99;

  /* ---------- Walkthrough ---------- */
  var walkFilter = "all";

  function stepKey(ch, i) { return ch.id + ":" + i; }

  function totalSteps() {
    return D.walkthrough.reduce(function (n, ch) { return n + ch.steps.length; }, 0);
  }

  function updateWalkProgress() {
    var done = U.loadList(WALK_KEY);
    var total = totalSteps();
    var count = 0;
    D.walkthrough.forEach(function (ch) {
      ch.steps.forEach(function (_, i) { if (done.indexOf(stepKey(ch, i)) !== -1) count += 1; });
    });
    var pct = total ? Math.round((count / total) * 100) : 0;
    document.getElementById("walk-bar").style.transform = "scaleX(" + (total ? count / total : 0) + ")";
    document.getElementById("walk-count").textContent = pct + "% · " + count + " / " + total + " ขั้นตอน";

    document.querySelectorAll(".chapter").forEach(function (node) {
      var ch = D.walkthrough.filter(function (c) { return c.id === node.getAttribute("data-id"); })[0];
      var n = ch.steps.filter(function (_, i) { return done.indexOf(stepKey(ch, i)) !== -1; }).length;
      var badge = node.querySelector(".quest-count");
      badge.textContent = n + "/" + ch.steps.length;
      badge.classList.toggle("is-full", n === ch.steps.length);
      node.classList.toggle("is-complete", n === ch.steps.length);
    });
  }

  function applyWalkFilter() {
    var done = U.loadList(WALK_KEY);
    document.querySelectorAll(".chapter").forEach(function (node) {
      var part = node.getAttribute("data-part");
      var partOk = walkFilter === "all" || walkFilter === "todo" || walkFilter === part;
      var complete = node.classList.contains("is-complete");
      node.hidden = !partOk || (walkFilter === "todo" && complete);
      node.querySelectorAll(".step").forEach(function (li) {
        li.hidden = walkFilter === "todo" && done.indexOf(li.getAttribute("data-key")) !== -1;
      });
    });
  }

  function renderWalkthrough() {
    var done = U.loadList(WALK_KEY);
    U.mount("walk-list", D.walkthrough.map(function (ch, idx) {
      var steps = ch.steps.map(function (st, i) {
        var key = stepKey(ch, i);
        var box = el("input", { type: "checkbox" });
        box.checked = done.indexOf(key) !== -1;
        box.addEventListener("change", function () {
          var cur = U.loadList(WALK_KEY).filter(function (x) { return x !== key; });
          U.saveList(WALK_KEY, box.checked ? cur.concat(key) : cur);
          updateWalkProgress();
        });
        return el("li", { class: "step step-" + st.t, "data-key": key }, [
          el("label", {}, [
            box,
            el("span", { class: "step-type", text: TYPE_LABEL[st.t] }),
            el("span", { class: "step-text" }, [
              document.createTextNode(st.s),
              st.d ? el("small", { class: "step-detail", text: st.d }) : null
            ])
          ])
        ]);
      });
      return el("details", { class: "quest chapter", "data-id": ch.id, "data-part": ch.part, open: idx === 0 ? "" : null }, [
        el("summary", {}, [
          el("span", { class: "quest-title" }, [
            el("small", { class: "chapter-no", text: (ch.part === "dlc" ? "DLC " : "บทที่ ") + (idx + 1) }),
            el("strong", { text: ch.title }),
            el("small", { text: "Lv " + ch.lv })
          ]),
          el("span", { class: "quest-count" })
        ]),
        el("ol", { class: "quest-steps walk-steps" }, steps)
      ]);
    }));
    updateWalkProgress();
  }

  function setupWalkControls() {
    var group = document.getElementById("walk-filters");
    group.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button");
      if (!btn) return;
      group.querySelectorAll("button").forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      walkFilter = btn.getAttribute("data-part");
      applyWalkFilter();
    });
    document.getElementById("walk-reset").addEventListener("click", function () {
      U.saveList(WALK_KEY, []);
      renderWalkthrough();
      applyWalkFilter();
    });
  }

  /* ---------- Build ---------- */
  function classByName(name) {
    return D.classes.filter(function (c) { return c.name === name; })[0];
  }

  /* เลเวล = เลเวลคลาส + ผลรวมค่าที่อัปเพิ่ม (ค่าที่ต่ำกว่าค่าเริ่มต้นของคลาสจะถูกปัดขึ้น) */
  function levelFor(cls, target) {
    return cls.s.reduce(function (lv, base, i) { return lv + Math.max(0, target[i] - base); }, cls.lv);
  }

  function statBars(values) {
    return el("div", { class: "build-stats" }, U.STAT_NAMES.map(function (name, i) {
      var fill = el("span", { class: "bar-fill" });
      fill.style.transform = "scaleX(" + values[i] / MAX_STAT + ")";
      return el("div", { class: "bar-row" }, [
        el("span", { class: "bar-label", text: name }),
        el("span", { class: "bar" }, [fill]),
        el("span", { class: "bar-val", text: String(values[i]) })
      ]);
    }));
  }

  function listBlock(title, items) {
    if (!items.length) return null;
    return el("div", { class: "build-list" }, [
      el("h4", { text: title }),
      el("ul", {}, items.map(function (t) { return el("li", { text: t }); }))
    ]);
  }

  function renderBuilds() {
    U.mount("build-list", D.builds.map(function (b) {
      var cls = classByName(b.cls);
      var useBtn = el("button", { type: "button", class: "chip", text: "ใช้ในตัววางแผน" });
      useBtn.addEventListener("click", function () {
        fillPlanner(b.cls, b.stats);
        document.getElementById("planner").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return el("article", { class: "build", "data-search": [b.name, b.style, b.cls, b.tip].concat(b.weapons, b.talismans, b.spells).join(" ") }, [
        el("div", { class: "build-head" }, [
          el("div", {}, [el("p", { class: "eyebrow", text: b.style }), el("h3", { text: b.name })]),
          el("span", { class: "tag", text: "ความยาก " + "★★★".slice(0, b.diff) + "☆☆☆".slice(0, 3 - b.diff) })
        ]),
        el("p", { class: "build-meta", text: "คลาสเริ่มต้น: " + cls.th + " (" + cls.name + ") · เลเวล " + levelFor(cls, b.stats) }),
        el("p", { class: "build-tip", text: b.tip }),
        statBars(b.stats),
        el("div", { class: "build-lists" }, [
          listBlock("อาวุธ", b.weapons),
          listBlock("ทาลิสแมน", b.talismans),
          listBlock("เวทมนตร์", b.spells)
        ]),
        useBtn
      ]);
    }));
  }

  /* ---------- ตัววางแผน ---------- */
  function readPlanner() {
    return Array.prototype.map.call(document.querySelectorAll("#plan-stats input"), function (inp) {
      var v = parseInt(inp.value, 10);
      if (isNaN(v)) v = 1;
      return Math.min(MAX_STAT, Math.max(1, v));
    });
  }

  function updatePlanner() {
    var target = readPlanner();
    var cls = D.classes[document.getElementById("plan-class").selectedIndex];
    document.getElementById("plan-level").textContent = String(levelFor(cls, target));

    var ranked = D.classes
      .map(function (c) { return { c: c, lv: levelFor(c, target) }; })
      .sort(function (a, b) { return a.lv - b.lv; });
    var best = ranked[0];
    var tied = ranked.filter(function (r) { return r.lv === best.lv; }).map(function (r) { return r.c.th; });
    document.getElementById("plan-best").textContent =
      "คลาสที่ประหยัดเลเวลที่สุดสำหรับค่านี้: " + tied.join(", ") + " (เลเวล " + best.lv + ")";

    document.querySelectorAll("#plan-stats input").forEach(function (inp, i) {
      inp.classList.toggle("is-below", target[i] < cls.s[i]);
      inp.title = "ค่าเริ่มต้นของคลาส: " + cls.s[i];
    });
  }

  function fillPlanner(className, values) {
    var sel = document.getElementById("plan-class");
    sel.selectedIndex = D.classes.indexOf(classByName(className));
    document.querySelectorAll("#plan-stats input").forEach(function (inp, i) { inp.value = values[i]; });
    updatePlanner();
  }

  function setupPlanner() {
    var sel = document.getElementById("plan-class");
    D.classes.forEach(function (c) { sel.appendChild(el("option", { value: c.name, text: c.th + " (" + c.name + ")" })); });
    U.mount("plan-stats", U.STAT_NAMES.map(function (name) {
      return el("label", { class: "plan-stat" }, [
        el("span", { text: name }),
        el("input", { type: "number", min: "1", max: String(MAX_STAT), inputmode: "numeric" })
      ]);
    }));
    sel.addEventListener("change", function () {
      var cls = D.classes[sel.selectedIndex];
      document.querySelectorAll("#plan-stats input").forEach(function (inp, i) {
        if (parseInt(inp.value, 10) < cls.s[i]) inp.value = cls.s[i];
      });
      updatePlanner();
    });
    document.getElementById("plan-stats").addEventListener("input", updatePlanner);
    fillPlanner(D.classes[0].name, D.classes[0].s);
  }

  renderWalkthrough();
  setupWalkControls();
  renderBuilds();
  setupPlanner();
})();
