/* วัตถุดิบคราฟต์ และ ไอเทมรูน */
(function () {
  "use strict";

  var D = window.ER_DATA;
  var U = window.ER_UI;
  var el = U.el;
  var matFilter = "all";

  function fmt(n) { return n.toLocaleString("en-US"); }

  function renderMaterials() {
    U.mount("mat-list", D.materials.map(function (m) {
      return el("tr", { class: "mat-row", "data-part": m.dlc ? "dlc" : "base", "data-search": [m.n, m.w, m.u].join(" ") }, [
        el("td", {}, [el("strong", { text: m.n }), m.dlc ? el("small", { class: "tag-dlc", text: "DLC" }) : null]),
        el("td", { text: m.w }),
        el("td", { text: m.u })
      ]);
    }));
  }

  function applyMatFilter() {
    document.querySelectorAll(".mat-row").forEach(function (r) {
      var ok = matFilter === "all" || r.getAttribute("data-part") === matFilter;
      r.classList.toggle("is-filtered", !ok);
    });
  }

  function renderRunes() {
    U.mount("rune-tips", D.runeTips.map(function (t) { return el("li", { text: t }); }));

    U.mount("rune-list", D.runeItems.map(function (r) {
      var regions = Object.keys(r.locs);
      var count = regions.reduce(function (n, k) { return n + r.locs[k].length; }, 0);
      var all = [];
      regions.forEach(function (k) { all = all.concat(k, r.locs[k]); });
      return el("details", { class: "quest rune-item", "data-search": [r.n].concat(all).join(" ") }, [
        el("summary", {}, [
          el("span", { class: "quest-title" }, [
            el("strong", { text: r.n }),
            r.dlc ? el("small", { class: "tag-dlc", text: "DLC" }) : null,
            el("small", { text: count + " จุด" })
          ]),
          el("span", { class: "rune-value", text: fmt(r.v) + " รูน" })
        ]),
        el("div", { class: "rune-locs" }, regions.map(function (k) {
          return el("div", { class: "rune-region" }, [
            el("h4", { text: k }),
            el("ul", {}, r.locs[k].map(function (t) { return el("li", { text: t }); }))
          ]);
        }))
      ]);
    }));

    U.mount("rune-farm", D.runeFarming.map(function (f) {
      return el("tr", {}, [el("td", {}, [el("strong", { text: f.s })]), el("td", { text: f.v }), el("td", { text: f.d })]);
    }));
  }

  function setup() {
    renderMaterials();
    renderRunes();
    var group = document.getElementById("mat-filters");
    group.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button");
      if (!btn) return;
      group.querySelectorAll("button").forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      matFilter = btn.getAttribute("data-mat");
      applyMatFilter();
    });
  }

  setup();
})();
