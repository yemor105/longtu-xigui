/* ================= 龙途 I · 汐归 · 引擎 ================= */
(function () {
  "use strict";

  var NODES = window.STORY.nodes;
  var START = window.STORY.start;

  /* ---------- 存储层：优先原生 SharedPreferences，兜底 localStorage ---------- */
  var hasNative = (typeof window.NativeStore !== "undefined" && window.NativeStore !== null);
  var Store = {
    get: function (k) {
      if (hasNative) { try { var v = window.NativeStore.get(k); if (v !== null && v !== undefined) return v; } catch (e) {} }
      try { return localStorage.getItem(k); } catch (e) { return null; }
    },
    set: function (k, v) {
      if (hasNative) { try { window.NativeStore.set(k, v); } catch (e) {} }
      try { localStorage.setItem(k, v); } catch (e) {}
    },
    del: function (k) {
      if (hasNative) { try { window.NativeStore.del(k); } catch (e) {} }
      try { localStorage.removeItem(k); } catch (e) {}
    }
  };

  /* ---------- DOM ---------- */
  var stage = document.getElementById("stage");
  var bgA = document.getElementById("bg");
  var dialog = document.getElementById("dialog");
  var nameTag = document.getElementById("nameTag");
  var textEl = document.getElementById("text");
  var nextHint = document.getElementById("nextHint");
  var choicesEl = document.getElementById("choices");
  var standee = document.getElementById("standee");
  var chapterCard = document.getElementById("chapterCard");
  var chapTag = document.getElementById("chapTag");
  var overlay = document.getElementById("overlay");
  var screenTitle = document.getElementById("screen-title");
  var toastEl = document.getElementById("toast");
  var panelSave = document.getElementById("panel-save");
  var panelGallery = document.getElementById("panel-gallery");
  var panelCodex = document.getElementById("panel-codex");
  var panelSettings = document.getElementById("panel-settings");
  var panelEnd = document.getElementById("panel-end");
  var panelPause = document.getElementById("panel-pause");
  var panelConfirm = document.getElementById("panel-confirm");
  var slotsEl = document.getElementById("slots");
  var panelChangelog = document.getElementById("panel-changelog");
  var clogListEl = document.getElementById("clogList");
  var updStatusEl = document.getElementById("updStatus");
  var panelFeedback = document.getElementById("panel-feedback");
  var fbTypes = document.getElementById("fbTypes");
  var fbTitleEl = document.getElementById("fbTitle");
  var fbTextEl = document.getElementById("fbText");
  var fbContactEl = document.getElementById("fbContact");
  var fbTipEl = document.getElementById("fbTip");
  var fbVerEl = document.getElementById("fbVer");
  var panelUpdate = document.getElementById("panel-update");
  var updBody = document.getElementById("updBody");
  var updCur = document.getElementById("updCur");
  var updStatus2 = document.getElementById("updStatus2");
  var updDot = document.getElementById("updDot");
  var panelDownload = document.getElementById("panel-download");
  var dlPill = document.getElementById("dlPill");
  var dlFill = document.getElementById("dlFill");
  var dlPct = document.getElementById("dlPct");
  var dlSize = document.getElementById("dlSize");
  var dlSrc = document.getElementById("dlSrc");
  var dlTip = document.getElementById("dlTip");
  var dlNote = document.getElementById("dlNote");
  var dlVer = document.getElementById("dlVer");
  var dlCancelBtn = document.getElementById("dlCancel");
  var dlBrowserBtn = document.getElementById("dlBrowser");
  var dlInstallBtn = document.getElementById("dlInstall");

  var bgB = document.createElement("div");
  bgB.className = "bg-layer";
  bgB.id = "bgB";
  stage.insertBefore(bgB, document.getElementById("grain"));

  var CHAR = {
    jin: { name: "烬墟", alias: "火龙" },
    ye: { name: "夜陌", alias: "黑龙" },
    bai: { name: "白汐", alias: "白龙" }
  };
  var BG_OK = ["forest", "cliff", "night", "hall", "facility", "escape", "void"];

  /* ---------- 状态 ---------- */
  var S = {
    nodeId: null,
    flags: {},
    bg: "forest",
    char: null,
    chapter: "序章 · 烬余",
    playing: false,
    ended: false,
    saveMode: "save"
  };

  var typing = false, typerTimer = null, fullText = "", ti = 0;
  var settings = { speed: "mid", font: "m" };
  try {
    var rawSet = Store.get("settings");
    if (rawSet) settings = JSON.parse(rawSet);
  } catch (e) {}

  var SPEED = { slow: 62, mid: 34, fast: 15 };
  var FONTSIZE = { s: "2.3vmin", m: "2.62vmin", l: "2.95vmin" };

  /* ---------- 小工具 ---------- */
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("on"); }, 1600);
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function fmtTime(ts) {
    var d = new Date(ts);
    return d.getFullYear() + "/" + pad(d.getMonth() + 1) + "/" + pad(d.getDate()) +
      " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  /* ---------- 背景 ---------- */
  function setBg(name) {
    if (!name || name === S.bg) return;
    if (BG_OK.indexOf(name) < 0) name = "void";
    S.bg = name;
    var next = bgA.classList.contains("on") ? bgB : bgA;
    var cur = next === bgA ? bgB : bgA;
    next.className = "bg-layer bg-" + name;
    void next.offsetWidth;
    next.classList.add("on");
    cur.classList.remove("on");
  }

  /* ---------- 立绘占位 ---------- */
  function setChar(key) {
    S.char = key || null;
    if (!key || !CHAR[key]) {
      standee.classList.add("hide");
      return;
    }
    standee.className = "standee " + key;
    standee.querySelector(".sil-name").textContent = CHAR[key].name;
    standee.querySelector(".sil-tag").textContent = CHAR[key].name + " · " + CHAR[key].alias;
    standee.classList.remove("hide");
  }

  /* ---------- 打字机 ---------- */
  function stopTyping() {
    if (typerTimer) { clearInterval(typerTimer); typerTimer = null; }
    typing = false;
  }
  function finishTyping() {
    stopTyping();
    textEl.textContent = fullText;
    nextHint.classList.add("on");
  }
  function typeText(str, cls) {
    stopTyping();
    fullText = str || "";
    textEl.className = cls || "";
    textEl.textContent = "";
    nextHint.classList.remove("on");
    if (!fullText.length) { nextHint.classList.add("on"); return; }
    typing = true;
    ti = 0;
    typerTimer = setInterval(function () {
      ti += 1;
      textEl.textContent = fullText.slice(0, ti);
      if (ti >= fullText.length) {
        stopTyping();
        var nn = NODES[S.nodeId];
        if (!nn || nn.type !== "choice") nextHint.classList.add("on");
      }
    }, SPEED[settings.speed] || 34);
  }

  /* ---------- 节点渲染 ---------- */
  function showDialog(on) {
    if (on) dialog.classList.remove("hide");
    else dialog.classList.add("hide");
  }

  function render(node) {
    if (node.bg) setBg(node.bg);
    if (node.hasOwnProperty("char")) setChar(node.char);

    choicesEl.innerHTML = "";

    switch (node.type) {
      case "title":
        showDialog(false);
        chapterCard.classList.remove("hide");
        chapterCard.querySelector(".cc-no").textContent = node.ch || "序章";
        chapterCard.querySelector(".cc-name").textContent = node.sub || "";
        S.chapter = (node.ch || "序章") + " · " + (node.sub || "").replace(/\s/g, "");
        chapTag.textContent = S.chapter;
        break;

      case "narr":
      case "flash":
        showDialog(true);
        nameTag.classList.remove("on");
        nameTag.textContent = "";
        typeText(node.text, node.type === "flash" ? "flash" : "narr");
        break;

      case "inner":
        showDialog(true);
        nameTag.classList.remove("on");
        typeText(node.text, "inner");
        break;

      case "say":
      case "flashsay":
        showDialog(true);
        nameTag.textContent = node.who || "";
        nameTag.classList.add("on");
        typeText(node.text, node.type === "flashsay" ? "flash" : "");
        break;

      case "choice":
        if (node.prompt) {
          showDialog(true);
          nameTag.classList.remove("on");
          typeText(node.prompt, "narr");
        } else {
          showDialog(false);
        }
        nextHint.classList.remove("on");
        buildChoices(node);
        break;

      case "end":
        showDialog(false);
        panelEnd.querySelector("#endCh").textContent = node.ch || "";
        panelEnd.querySelector("#endLine").textContent = node.line || "—— 章末 ——";
        panelEnd.querySelector("#endText").textContent = node.text || "";
        panelEnd.querySelector("#endNote").textContent = node.note || "";
        S.ended = true;
        openOverlay(panelEnd);
        break;
    }
  }

  function buildChoices(node) {
    node.options.forEach(function (opt, i) {
      var b = document.createElement("button");
      b.className = "choice";
      b.style.animationDelay = (i * 0.06) + "s";
      b.textContent = opt.text;
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        applyFlags(opt.set);
        S.flags["_lastChoice"] = opt.text;
        choicesEl.innerHTML = "";
        go(opt.next);
      });
      choicesEl.appendChild(b);
    });
  }

  function applyFlags(set) {
    if (!set) return;
    var eq = set.indexOf("=");
    if (eq > 0) S.flags[set.slice(0, eq)] = set.slice(eq + 1);
    else S.flags[set] = true;
  }

  /* ---------- 推进 ---------- */
  /* 撤回：记录走过的节点，可逐句回退 */
  var hist = [];

  function pushHist(id) {
    var node = NODES[id];
    if (!node || node.type === "title") return;
    hist.push({
      id: id,
      flags: JSON.parse(JSON.stringify(S.flags || {})),
      chapter: S.chapter
    });
    if (hist.length > 300) hist.shift();
  }

  function go(id, fromBack) {
    if (!fromBack && S.nodeId) pushHist(S.nodeId);
    var node = NODES[id];
    if (!node) { toast("节点缺失：" + id); return; }
    S.nodeId = id;
    render(node);
    if (node.type !== "end") autoSave();
  }

  function advance() {
    var node = NODES[S.nodeId];
    if (!node) return;
    if (node.type === "choice") return;
    if (node.type === "end") return;
    if (node.next) go(node.next);
  }

  function backOne() {
    if (!S.playing) { toast("先开始游戏再撤回"); return; }
    if (!hist.length) { toast("已经回到最前面了"); return; }
    stopTyping();
    var last = hist.pop();
    if (!last || !NODES[last.id]) { toast("这一步撤不回去了"); return; }
    S.flags = last.flags || {};
    S.chapter = last.chapter || S.chapter;
    S.nodeId = last.id;
    render(NODES[last.id]);
    if (NODES[last.id].type !== "end") autoSave();
    toast("已回溯一句");
  }

  function onStageTap(e) {
    if (e.target.closest("button")) return;
    if (e.target.closest("#choices")) return;
    if (!S.playing) return;
    var node = NODES[S.nodeId];
    if (!node) return;
    if (node.type === "title") return;
    if (typing) { finishTyping(); return; }
    if (node.type === "choice") return;
    advance();
  }

  /* ---------- 存档 ---------- */
  function snapshot() {
    var node = NODES[S.nodeId];
    var preview = "";
    if (node) preview = node.text || node.prompt || node.sub || "";
    return {
      node: S.nodeId,
      flags: S.flags,
      bg: S.bg,
      char: S.char,
      chapter: S.chapter,
      preview: preview.slice(0, 22),
      type: node ? node.type : "",
      ts: Date.now()
    };
  }

  function autoSave() {
    try { Store.set("save_auto", JSON.stringify(snapshot())); } catch (e) {}
  }

  function saveTo(slot) {
    try { Store.set("save_" + slot, JSON.stringify(snapshot())); } catch (e) { toast("存档失败"); return; }
    toast("已存入 " + slot + " 号存档");
    renderSlots();
  }

  function readSlot(key) {
    var raw = Store.get(key);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  function loadFrom(key) {
    var d = readSlot(key);
    if (!d) { toast("该存档为空"); return; }
    hist = [];
    S.nodeId = d.node;
    S.flags = d.flags || {};
    S.bg = d.bg || "forest";
    S.char = d.char || null;
    S.chapter = d.chapter || "序章 · 烬余";
    S.playing = true;
    S.ended = false;
    chapTag.textContent = S.chapter;

    // 背景直接切换（不走过渡残留）
    bgA.className = "bg-layer bg-" + (S.bg || "forest");
    bgB.className = "bg-layer";
    void bgA.offsetWidth;
    bgA.classList.add("on");

    screenTitle.classList.add("hide");
    closeOverlay();
    showDialog(true);
    var node = NODES[S.nodeId];
    if (node) {
      if (node.bg) setBg(node.bg);
      if (node.hasOwnProperty("char")) setChar(node.char);
      render(node);
    }
    toast("已读取存档");
  }

  function renderSlots() {
    slotsEl.innerHTML = "";
    var nos = [];
    for (var i = 1; i <= 10; i++) nos.push(String(i));
    nos.forEach(function (no) {
      var d = readSlot("save_" + no);
      var row = document.createElement("div");
      row.className = "slot" + (d ? "" : " empty");
      var title = d ? (d.chapter || "序章") : "空 存 档";
      var sub = d ? (d.preview || "") : (S.saveMode === "save" ? "轻触以存入当前位置" : "此栏位尚未使用");
      row.innerHTML =
        '<div class="slot-no">' + no + '</div>' +
        '<div class="slot-body"><div class="slot-t"></div><div class="slot-d"></div></div>' +
        '<div class="slot-act"></div>' +
        '<button class="slot-del">删除</button>';
      row.querySelector(".slot-t").textContent = title;
      row.querySelector(".slot-d").textContent = sub;
      row.querySelector(".slot-act").textContent =
        S.saveMode === "save" ? (d ? "覆 盖" : "存 入") : (d ? "读 取" : "空");
      if (!d) row.querySelector(".slot-del").style.visibility = "hidden";

      row.addEventListener("click", function (ev) {
        if (ev.target.classList.contains("slot-del")) return;
        if (S.saveMode === "save") {
          if (d) {
            confirmBox("覆盖 " + no + " 号存档？\n原记录：" + (d.chapter || "") + "　" + fmtTime(d.ts),
              function () { saveTo(no); renderSlots(); openOverlay(panelSave); });
          } else {
            saveTo(no);
          }
        } else {
          loadFrom("save_" + no);
        }
      });
      row.querySelector(".slot-del").addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (!d) return;
        confirmBox("删除 " + no + " 号存档？\n此操作不可撤销。", function () {
          Store.del("save_" + no);
          renderSlots();
          openOverlay(panelSave);
          toast("已删除");
        });
      });
      slotsEl.appendChild(row);
    });
  }

  /* ---------- 面板 ---------- */
  function openOverlay(panel) {
    [panelSave, panelGallery, panelCodex, panelSettings, panelEnd, panelPause, panelConfirm, panelChangelog, panelUpdate, panelFeedback, panelDownload]
      .forEach(function (p) { p.classList.add("hide"); });
    overlay.classList.remove("hide");
    if (panel) panel.classList.remove("hide");
  }
  function closeOverlay() {
    overlay.classList.add("hide");
    [panelSave, panelGallery, panelCodex, panelSettings, panelEnd, panelPause, panelConfirm, panelChangelog, panelUpdate, panelFeedback, panelDownload]
      .forEach(function (p) { p.classList.add("hide"); });
  }

  var confirmCb = null;
  function confirmBox(msg, cb) {
    document.getElementById("confirmMsg").textContent = msg;
    confirmCb = cb;
    openOverlay(panelConfirm);
  }

  /* ---------- 图鉴 ---------- */
  var GALLERY_TOTAL = 12;
  function buildGallery() {
    var grid = document.getElementById("galGrid");
    grid.innerHTML = "";
    for (var i = 1; i <= GALLERY_TOTAL; i++) {
      var c = document.createElement("div");
      c.className = "gal-cell locked";
      c.textContent = "？";
      grid.appendChild(c);
    }
    document.getElementById("galCount").textContent = "已收录 0 / " + GALLERY_TOTAL;
  }

  /* ---------- 龙谱 ---------- */
  function buildCodex() {
    var tabs = document.getElementById("codexTabs");
    var detail = document.getElementById("codexDetail");
    tabs.innerHTML = "";
    window.CODEX.forEach(function (c, i) {
      var t = document.createElement("button");
      t.className = "ctab" + (i === 0 ? " on" : "") + (isSealed(c) ? " seal" : "");
      t.textContent = c.short || c.name;
      t.addEventListener("click", function () {
        Array.prototype.forEach.call(tabs.children, function (x) { x.classList.remove("on"); });
        t.classList.add("on");
        showCodex(c);
      });
      tabs.appendChild(t);
    });
    if (window.CODEX[0]) showCodex(window.CODEX[0]);
  }
  function cxKeyName(c) { return "cx_unlock_" + c.id; }
  function isSealed(c) { return !!(c.key && Store.get(cxKeyName(c)) !== "1"); }
  function markTab(c) {
    var tabs = document.getElementById("codexTabs");
    if (!tabs) return;
    Array.prototype.forEach.call(tabs.children, function (x) {
      if (x.textContent === (c.short || c.name)) x.classList.toggle("seal", isSealed(c));
    });
  }
  function showCodex(c) {
    var d = document.getElementById("codexDetail");
    d.innerHTML = "";
    if (isSealed(c)) { showSealed(c); return; }
    var head = document.createElement("div");
    head.className = "cd-head";
    head.innerHTML = '<div class="cd-name"></div><div class="cd-alias"></div>';
    head.querySelector(".cd-name").textContent = c.name;
    head.querySelector(".cd-alias").textContent = c.alias || "";
    d.appendChild(head);
    var rows = document.createElement("div");
    rows.className = "cd-rows";
    c.rows.forEach(function (r) {
      var row = document.createElement("div");
      row.className = "cd-row";
      row.innerHTML = '<div class="cd-k"></div><div class="cd-v"></div>';
      row.querySelector(".cd-k").textContent = r[0];
      row.querySelector(".cd-v").textContent = r[1];
      rows.appendChild(row);
    });
    d.appendChild(rows);
    d.scrollTop = 0;
  }
  function showSealed(c) {
    var d = document.getElementById("codexDetail");
    var head = document.createElement("div");
    head.className = "cd-head";
    head.innerHTML = '<div class="cd-name"></div><div class="cd-alias"></div>';
    head.querySelector(".cd-name").textContent = c.name;
    d.appendChild(head);

    var box = document.createElement("div");
    box.className = "cd-seal";
    box.innerHTML =
      '<div class="cd-seal-mark">◈</div>' +
      '<div class="cd-seal-t">该档案已被封印</div>' +
      '<div class="cd-seal-s">需以密钥解封，方可查阅完整记录</div>' +
      '<div class="cd-seal-row"><input class="cd-seal-in" type="text" placeholder="输入密钥" ' +
      'autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">' +
      '<button class="cd-seal-btn">解 封</button></div>' +
      '<div class="cd-seal-err"></div>';
    d.appendChild(box);

    var inp = box.querySelector(".cd-seal-in");
    var err = box.querySelector(".cd-seal-err");
    function tryOpen() {
      var v = (inp.value || "").trim();
      if (!v) { err.textContent = "密钥不能为空"; return; }
      if (v.toLowerCase() === String(c.key).toLowerCase()) {
        Store.set(cxKeyName(c), "1");
        markTab(c);
        showCodex(c);
        var toast = document.getElementById("toast");
        if (toast) { toast.textContent = "档案已解封"; toast.className = "show"; setTimeout(function () { toast.className = ""; }, 1600); }
      } else {
        err.textContent = "密钥不匹配";
        box.classList.remove("shake");
        void box.offsetWidth;
        box.classList.add("shake");
        inp.value = "";
        inp.focus();
      }
    }
    box.querySelector(".cd-seal-btn").addEventListener("click", function (e) { e.stopPropagation(); tryOpen(); });
    inp.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Enter") { e.preventDefault(); tryOpen(); }
    });
    d.scrollTop = 0;
  }


  /* ---------- 版本与在线更新 ---------- */
  var APP_VER = "0.19.1";
  /* 用整数 versionCode 判断是否需要更新，字符串版本号只用于展示 */
  var APP_CODE = 24;
  try {
    if (hasNative && window.NativeStore && typeof window.NativeStore.getVersionCode === "function") {
      var codeNow = parseInt(window.NativeStore.getVersionCode(), 10);
      if (codeNow > 0) APP_CODE = codeNow;
    }
  } catch (e) {}

  /* 更新源写死在此处，界面不展示、不提供修改入口 */
  var UPD = {
    enc: "aHR0cHM6Ly9jZG4uanNkZWxpdnIubmV0L2doL3llbW9yMTA1L2xvbmd0dS14aWd1aUBtYWluLw==",
    base: function () {
      try { var v = atob(this.enc); if (v && v.length > 8) return v; } catch (e) {}
      return "";
    }
  };

  var pendingUpdate = null;
  var dlTimer = null;
  var dlInfo = null;
  var dlStage = "idle";

  function setUpdStatus(t) { if (updStatusEl) updStatusEl.textContent = t; }
  function setUpdStatus2(t) { if (updStatus2) updStatus2.textContent = t; }

  function cmpVer(a, b) {
    var x = String(a || "0").split(".");
    var y = String(b || "0").split(".");
    var n = Math.max(x.length, y.length);
    for (var i = 0; i < n; i++) {
      var p = parseInt(x[i] || "0", 10) || 0;
      var q = parseInt(y[i] || "0", 10) || 0;
      if (p > q) return 1;
      if (p < q) return -1;
    }
    return 0;
  }

  function verTag(info) {
    if (info && info.version) return "v" + info.version;
    var c = info && parseInt(info.versionCode, 10);
    return "版本 " + (c > 0 ? c : "?");
  }

  /* 有整数 versionCode 就只比 versionCode，避免 0.9 与 0.10 之类被字符串比较误判 */
  function isNewer(info) {
    var rc = parseInt(info && info.versionCode, 10);
    if (!isNaN(rc) && rc > 0) return rc > APP_CODE;
    return cmpVer(info && info.version, APP_VER) > 0;
  }

  function canUpdate() {
    return hasNative && window.NativeStore && typeof window.NativeStore.httpGet === "function";
  }

  function checkUpdate(manual) {
    if (dlStage === "running" || dlStage === "installing") { toast("正在更新中"); return; }
    if (!canUpdate()) { if (manual) toast("当前环境不支持在线更新"); return; }
    var base = UPD.base();
    if (!base && typeof window.NativeStore.httpGetUpd !== "function") {
      setUpdStatus("当前已是最新内容 v" + APP_VER);
      setUpdStatus2("当前已是最新内容 v" + APP_VER);
      if (manual) toast("已是最新版本");
      return;
    }

    if (manual) { setUpdStatus("正在检查更新…"); setUpdStatus2("正在检查更新…"); }
    var raw = null;
    var stamp = Date.now();
    try {
      if (typeof window.NativeStore.httpGetUpd === "function") {
        raw = window.NativeStore.httpGetUpd("version.json?t=" + stamp);
      } else {
        raw = window.NativeStore.httpGet(base + "version.json?t=" + stamp);
      }
    } catch (e) {}
    if (!raw) {
      setUpdStatus("检查失败，请确认网络后重试");
      setUpdStatus2("检查失败，请确认网络后重试");
      if (manual) toast("检查失败，请确认网络连接");
      return;
    }
    var info = null;
    try { info = JSON.parse(raw); } catch (e) {}
    if (!info || (!info.version && !info.versionCode)) {
      setUpdStatus("更新信息异常");
      setUpdStatus2("更新信息异常");
      return;
    }
    if (isNewer(info)) {
      pendingUpdate = info;
      setUpdStatus("发现新版本 " + verTag(info));
      setUpdStatus2("发现新版本 " + verTag(info));
      if (updDot) updDot.classList.remove("hide");
      if (manual) buildUpdate();
      else toast("发现新版本 " + verTag(info) + "，可在更新公告中查看");
    } else {
      pendingUpdate = null;
      setUpdStatus("当前已是最新内容 v" + APP_VER);
      setUpdStatus2("当前已是最新内容 v" + APP_VER);
      if (updDot) updDot.classList.add("hide");
      if (manual) buildUpdate();
    }
  }

  function askUpdate(info) {
    var msg = "发现新版本 " + verTag(info) + "\n" + (info.note || "内容更新") +
      "\n\n将下载安装包并覆盖安装，存档不会丢失。\n下载在本应用内完成，可随时取消。\n是否立即更新？";
    confirmBox(msg, function () { startApkUpdate(info); });
  }

  /* ---------- 安装包下载 ---------- */
  function fmtMB(n) {
    if (!n) return "0.0 MB";
    return (n / 1048576).toFixed(2) + " MB";
  }

  function startApkUpdate(info) {
    if (!hasNative || !window.NativeStore.startApkDownload) {
      toast("当前环境不支持应用内更新");
      return;
    }
    try { window.NativeStore.resetDownload(); } catch (e) {}
    var started = false;
    try { started = window.NativeStore.startApkDownload(); } catch (e) {}
    if (!started) { toast("已有下载正在进行"); }

    dlInfo = info;
    dlStage = "running";
    dlPill.classList.add("hide");
    if (dlVer) dlVer.textContent = verTag(info);
    if (dlNote) dlNote.textContent = info.note || "";
    if (dlTip) dlTip.textContent = "安装包保存在应用私有目录，下载完成后自动唤起安装器。";
    dlFill.style.width = "0%";
    dlPct.textContent = "0.0%";
    dlSize.textContent = "0 / " + (info.size ? fmtMB(info.size) : "?");
    dlSrc.textContent = "准备下载";
    dlBrowserBtn.classList.add("hide");
    dlInstallBtn.classList.add("hide");
    dlCancelBtn.classList.remove("hide");
    openOverlay(panelDownload);

    clearInterval(dlTimer);
    dlTimer = setInterval(pollDownload, 450);
    pollDownload();
  }

  function pollDownload() {
    var st = null;
    try { st = JSON.parse(window.NativeStore.getDownload()); } catch (e) { return; }
    if (!st) return;

    var pct = st.total > 0 ? Math.min(100, (st.done * 100) / st.total) : 0;
    dlFill.style.width = pct.toFixed(1) + "%";
    dlPct.textContent = pct.toFixed(1) + "%";
    dlSize.textContent = fmtMB(st.done) + " / " + (st.total > 0 ? fmtMB(st.total) : "?");
    if (dlPill && dlStage === "running") {
      document.getElementById("dlPillPct").textContent = pct.toFixed(0) + "%";
    }

    if (st.state === "running") {
      dlStage = "running";
      dlSrc.textContent = "下载源 " + st.src + " / " + st.srcCount + " · " + (st.msg || "");
      if (dlTip) dlTip.textContent = "正在下载，请保持网络通畅；切换下载源时会短暂停顿。";
    } else if (st.state === "ok") {
      clearInterval(dlTimer);
      dlStage = "done";
      dlFill.style.width = "100%";
      dlPct.textContent = "100.0%";
      dlSize.textContent = fmtMB(st.total) + " / " + fmtMB(st.total);
      dlSrc.textContent = "下载完成";
      dlCancelBtn.classList.add("hide");
      dlTip.textContent = "正在唤起系统安装器…";
      autoInstall();
    } else if (st.state === "fail") {
      clearInterval(dlTimer);
      dlStage = "fail";
      dlSrc.textContent = st.msg || "全部下载源均不可用";
      dlTip.textContent = "可以点下方按钮交给系统浏览器下载，或在网络恢复后重试。";
      dlCancelBtn.textContent = "重 试";
      dlBrowserBtn.classList.remove("hide");
      dlPill.classList.add("hide");
    } else if (st.state === "cancel") {
      clearInterval(dlTimer);
      dlStage = "cancel";
      dlSrc.textContent = "已取消下载";
      dlTip.textContent = "";
      dlCancelBtn.textContent = "关 闭";
      dlPill.classList.add("hide");
    }
  }

  function autoInstall() {
    var r = "error";
    try { r = window.NativeStore.installApk(); } catch (e) {}
    if (r === "ok") {
      dlStage = "installing";
      dlTip.textContent = "已交给系统安装器，按提示完成覆盖安装即可。";
      dlInstallBtn.classList.remove("hide");
    } else if (r === "perm") {
      dlStage = "done";
      dlTip.textContent = "需要允许本应用安装其他应用。已打开设置，请为本应用打开开关后返回，再点「立即安装」。";
      dlInstallBtn.classList.remove("hide");
      try { window.NativeStore.openInstallSettings(); } catch (e) {}
    } else {
      dlStage = "done";
      dlTip.textContent = r === "bad"
        ? "下载的安装包不完整，可点「立即安装」重试，或重新下载。"
        : r === "nofile"
          ? "没找到已下载的安装包，可点「立即安装」重试。"
          : "安装器未能启动，可点「立即安装」重试。";
      dlInstallBtn.classList.remove("hide");
    }
  }

  dlCancelBtn.addEventListener("click", function () {
    if (dlStage === "running") {
      try { window.NativeStore.cancelDownload(); } catch (e) {}
      dlCancelBtn.textContent = "关 闭";
      dlStage = "cancel";
      dlSrc.textContent = "正在取消…";
      clearInterval(dlTimer);
      setTimeout(function () { closeOverlay(); dlPill.classList.add("hide"); }, 600);
    } else if (dlStage === "fail") {
      startApkUpdate(dlInfo || { version: APP_VER, versionCode: APP_CODE });
    } else {
      closeOverlay();
    }
  });

  dlInstallBtn.addEventListener("click", function () {
    var r = "error";
    try { r = window.NativeStore.installApk(); } catch (e) {}
    if (r === "perm") {
      dlTip.textContent = "请先允许本应用安装其他应用，然后返回再试。";
      try { window.NativeStore.openInstallSettings(); } catch (e) {}
    } else if (r === "ok") {
      dlTip.textContent = "已交给系统安装器。";
    } else if (r === "bad") {
      dlTip.textContent = "下载的安装包不完整（可能中途断网），请点「重新下载」再试。";
      dlInstallBtn.classList.add("hide");
      dlCancelBtn.textContent = "重新下载";
      dlStage = "fail";
    } else {
      dlTip.textContent = "找不到已下载的安装包（" + r + "），请点「重新下载」。";
      dlInstallBtn.classList.add("hide");
      dlCancelBtn.textContent = "重新下载";
      dlStage = "fail";
    }
  });

  dlBrowserBtn.addEventListener("click", function () {
    try { window.NativeStore.openBrowserDownload(); } catch (e) {}
    dlTip.textContent = "已交给浏览器，下载完成后点通知栏里的安装包即可。";
  });

  dlPill.addEventListener("click", function () {
    openOverlay(panelDownload);
    dlPill.classList.add("hide");
  });

  /* ---------- 反馈 ---------- */
  var fbKind = "bug";
  var FB_NAME = { bug: "问题反馈", story: "剧情建议", other: "其他" };

  function openFeedback() {
    if (fbVerEl) fbVerEl.textContent = "v" + APP_VER;
    if (fbTipEl) {
      fbTipEl.textContent = "反馈会直接发送到作者邮箱，不会打断游戏。";
      fbTipEl.classList.remove("warn");
    }
    openOverlay(panelFeedback);
  }

  function copyPlain(t) {
    try {
      var ta = document.createElement("textarea");
      ta.value = t;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  /* ---------- 按住拖动：手指滑到哪个按钮，哪个就亮 ---------- */
  (function dragHover() {
    var cur = null;
    var pressing = false;

    function point(e) {
      var t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
      return t ? { x: t.clientX, y: t.clientY } : null;
    }

    function pick(x, y) {
      var el = document.elementFromPoint(x, y);
      while (el && el !== document.body) {
        if (el.classList && (el.classList.contains("mbtn") || el.classList.contains("choice"))) return el;
        el = el.parentElement;
      }
      return null;
    }

    function setCur(el) {
      if (cur === el) return;
      if (cur) cur.classList.remove("drag");
      cur = el;
      if (cur) cur.classList.add("drag");
    }

    function move(p) {
      if (!p) return;
      setCur(pick(p.x, p.y));
    }

    function stop() {
      pressing = false;
      document.body.classList.remove("dragmode");
      setCur(null);
    }

    document.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length > 1) { stop(); return; }
      pressing = true;
      document.body.classList.add("dragmode");
      move(point(e));
    }, { passive: true });

    document.addEventListener("touchmove", function (e) {
      if (!pressing) return;
      move(point(e));
    }, { passive: true });

    document.addEventListener("touchend", stop, { passive: true });
    document.addEventListener("touchcancel", stop, { passive: true });
  })();

  function submitFeedback() {
    var body = (fbTextEl.value || "").trim();
    if (body.length < 4) {
      fbTipEl.textContent = "写得太短了，多描述几句具体情况吧。";
      fbTipEl.classList.add("warn");
      return;
    }
    var title = (fbTitleEl.value || "").trim();
    var contact = (fbContactEl.value || "").trim();
    var subject = "《龙途 I·汐归》" + FB_NAME[fbKind] + (title ? "：" + title : "");
    var ua = (navigator.userAgent || "").slice(0, 120);
    var text = "【龙途 I·汐归 · " + FB_NAME[fbKind] + "】\n" +
      "版本：v" + APP_VER + "\n" +
      "设备：" + ua + "\n" +
      (contact ? "联系方式：" + contact + "\n" : "") +
      "\n" + body;

    if (fbTipEl) {
      fbTipEl.classList.remove("warn");
      fbTipEl.textContent = "正在发送…";
    }

    /* 首选后台直发；成功即结束，失败原因会带出来再兜底 */
    if (hasNative && window.NativeStore.postFeedback) {
      var payload = {
        _subject: subject,
        _template: "table",
        _captcha: "false",
        "类型": FB_NAME[fbKind],
        "标题": title || "（未填）",
        "内容": body,
        "版本": "v" + APP_VER,
        "设备": ua,
        "联系方式": contact || "（未留）",
        "时间": new Date().toLocaleString("zh-CN")
      };
      var resp = null;
      try { resp = window.NativeStore.postFeedback(JSON.stringify(payload)); } catch (e) { resp = null; }
      if (resp && resp.indexOf("ok:") === 0) {
        fbTipEl.textContent = "已送达作者邮箱，感谢反馈。";
        toast("反馈已发送");
        fbTextEl.value = "";
        fbTitleEl.value = "";
        return;
      }
      var why = resp && resp.indexOf("err:") === 0 ? resp.slice(4) : "请求没有回来";
      if (why.length > 40) why = why.slice(0, 40) + "…";
      fbTipEl.textContent = "后台发送没成功（" + why + "），正在改用邮箱应用…";
    }

    var r = "nomail";
    try {
      if (hasNative && window.NativeStore.sendFeedback) {
        r = window.NativeStore.sendFeedback(subject, text);
      }
    } catch (e) { r = "error"; }

    if (r === "ok") {
      fbTipEl.classList.remove("warn");
      fbTipEl.textContent = "已打开邮箱应用，收件人与正文已填好，点发送即可送达作者。";
      toast("已打开邮箱应用");
      return;
    }

    var copied = copyPlain(fbTipEl ? (subject + "\n\n" + text) : text);
    fbTipEl.classList.add("warn");
    fbTipEl.textContent = copied
      ? "没找到邮件应用，反馈内容已复制到剪贴板，可粘贴到邮件或 QQ 发给作者。"
      : "没找到邮件应用，请记下反馈内容后手动发送给作者。";
    toast(copied ? "已复制反馈内容" : "请手动发送反馈");
  }

  /* ---------- 更新公告 ---------- */
  function tagOf(t) {
    return t === "fix" ? "修复" : (t === "imp" ? "优化" : "新增");
  }

  function addUpdItem(box, t, text) {
    var row = document.createElement("div");
    row.className = "upd-item";
    if (t) {
      var tag = document.createElement("span");
      tag.className = "upd-tag " + t;
      tag.textContent = tagOf(t);
      row.appendChild(tag);
    }
    var txt = document.createElement("div");
    txt.textContent = text;
    row.appendChild(txt);
    box.appendChild(row);
  }

  function buildUpdate() {
    if (!updBody) return;
    if (updCur) updCur.textContent = "v" + APP_VER;
    updBody.innerHTML = "";

    var state = document.createElement("div");
    state.className = "upd-state";
    var info = pendingUpdate;

    if (info) {
      state.classList.add("has-new");
      state.textContent = "发现新版本 " + verTag(info);
      updBody.appendChild(state);

      var cmp = document.createElement("div");
      cmp.className = "upd-compare";
      cmp.innerHTML = '<span class="oc"></span><i>→</i><span class="nc"></span>';
      cmp.querySelector(".oc").textContent = "当前 v" + APP_VER;
      cmp.querySelector(".nc").textContent = "新版本 " + verTag(info);
      updBody.appendChild(cmp);

      var sec1 = document.createElement("div");
      sec1.className = "upd-sec";
      sec1.textContent = "本次更新内容";
      updBody.appendChild(sec1);

      var notes = info.notes && info.notes.length ? info.notes : (info.note ? [info.note] : []);
      if (!notes.length) {
        var block0 = (window.CHANGELOG || []).filter(function (b) {
          return b.v === info.version || (info.versionCode && b.code === info.versionCode);
        })[0];
        if (block0 && block0.items) {
          block0.items.forEach(function (it) { addUpdItem(updBody, it.t, it.text); });
        } else {
          addUpdItem(updBody, "", "内容更新");
        }
      } else {
        notes.forEach(function (n) { addUpdItem(updBody, "", n); });
      }
      if (updStatus2) updStatus2.textContent = "可更新至 " + verTag(info);
    } else {
      state.textContent = "当前已是最新版本 v" + APP_VER;
      updBody.appendChild(state);

      var block = (window.CHANGELOG || []).filter(function (b) { return b.v === APP_VER; })[0];
      var prev = (window.CHANGELOG || []).filter(function (b) { return b.v !== APP_VER; })[0];

      var cmp2 = document.createElement("div");
      cmp2.className = "upd-compare";
      cmp2.innerHTML = '<span class="oc"></span><i>→</i><span class="nc"></span>';
      cmp2.querySelector(".oc").textContent = prev ? "v" + prev.v : "初始版本";
      cmp2.querySelector(".nc").textContent = "当前 v" + APP_VER;
      updBody.appendChild(cmp2);

      var sec = document.createElement("div");
      sec.className = "upd-sec";
      sec.textContent = "本版本相对上一版的变化";
      updBody.appendChild(sec);

      if (block && block.items) {
        block.items.forEach(function (it) { addUpdItem(updBody, it.t, it.text); });
      } else {
        addUpdItem(updBody, "", "暂无本版本说明");
      }
      if (updStatus2) updStatus2.textContent = "当前已是最新内容 v" + APP_VER;
    }

    var btn = document.getElementById("checkUpd");
    if (btn) {
      btn.textContent = info ? "立 即 更 新" : "检 查 更 新";
      btn.disabled = dlStage === "running";
    }
  }

  /* ---------- 更新日志 ---------- */
  function buildChangelog() {
    var cur = document.getElementById("curVer");
    if (cur) cur.textContent = "v" + APP_VER;
    if (!clogListEl) return;
    clogListEl.innerHTML = "";
    var blocks = window.CHANGELOG || [];
    blocks.forEach(function (block) {
      var wrap = document.createElement("div");
      wrap.className = "clog-block";
      var head = document.createElement("div");
      head.className = "clog-head";
      head.innerHTML = '<span class="clog-v"></span><span class="clog-title"></span><span class="clog-date"></span>';
      head.querySelector(".clog-v").textContent = "v" + block.v;
      head.querySelector(".clog-title").textContent = block.title || "";
      head.querySelector(".clog-date").textContent = block.date || "";
      wrap.appendChild(head);
      (block.items || []).forEach(function (it) {
        var row = document.createElement("div");
        row.className = "clog-item";
        var tag = document.createElement("span");
        tag.className = "clog-tag " + (it.t || "new");
        tag.textContent = it.t === "fix" ? "修复" : (it.t === "imp" ? "优化" : "新增");
        var txt = document.createElement("div");
        txt.className = "clog-text";
        txt.textContent = it.text;
        row.appendChild(tag);
        row.appendChild(txt);
        wrap.appendChild(row);
      });
      clogListEl.appendChild(wrap);
    });
    setUpdStatus(pendingUpdate
      ? "发现新版本 " + verTag(pendingUpdate) + "，可更新"
      : "当前已是最新内容 v" + APP_VER);
  }

  /* ---------- 设置 ---------- */
  function syncSettings() {
    Array.prototype.forEach.call(document.getElementById("segSpeed").children, function (b) {
      b.classList.toggle("on", b.dataset.v === settings.speed);
    });
    Array.prototype.forEach.call(document.getElementById("segFont").children, function (b) {
      b.classList.toggle("on", b.dataset.v === settings.font);
    });
    textEl.style.fontSize = FONTSIZE[settings.font] || FONTSIZE.m;
  }
  function saveSettings() {
    try { Store.set("settings", JSON.stringify(settings)); } catch (e) {}
    syncSettings();
  }

  /* ---------- 主菜单 ---------- */
  function showTitle() {
    S.playing = false;
    closeOverlay();
    choicesEl.innerHTML = "";
    showDialog(false);
    chapterCard.classList.add("hide");
    screenTitle.classList.remove("hide");
  }

  function newGame() {
    hist = [];
    S.nodeId = null;
    S.flags = {};
    S.playing = true;
    S.ended = false;
    S.chapter = "序章 · 烬余";
    chapTag.textContent = S.chapter;
    bgA.className = "bg-layer bg-forest";
    bgB.className = "bg-layer";
    bgA.classList.add("on");
    screenTitle.classList.add("hide");
    closeOverlay();
    setChar(null);
    go(START);
  }

  function continueGame() {
    var d = readSlot("save_auto");
    if (!d) { toast("还没有可继续的进度"); return; }
    loadFrom("save_auto");
  }

  /* ---------- 交互分发 ---------- */
  function handleAct(act) {
    switch (act) {
      case "new":
        if (Store.get("save_auto")) {
          confirmBox("开始新的旅程？当前自动进度将被覆盖。", newGame);
        } else newGame();
        break;
      case "continue":
        continueGame();
        break;
      case "save":
        S.saveMode = "save";
        renderSlots();
        openOverlay(panelSave);
        panelSave.querySelector(".p-title").textContent = S.playing ? "存 档" : "存 档";
        break;
      case "load":
        S.saveMode = "load";
        renderSlots();
        openOverlay(panelSave);
        panelSave.querySelector(".p-title").textContent = "读 档";
        break;
      case "changelog":
        buildChangelog();
        openOverlay(panelChangelog);
        break;
      case "update":
        buildUpdate();
        openOverlay(panelUpdate);
        break;
      case "feedback":
        openFeedback();
        break;
      case "gallery":
        buildGallery();
        openOverlay(panelGallery);
        break;
      case "codex":
        buildCodex();
        openOverlay(panelCodex);
        break;
      case "settings":
        syncSettings();
        openOverlay(panelSettings);
        break;
      case "back":
        backOne();
        break;
      case "menu":
        openOverlay(panelPause);
        break;
      case "close":
        closeOverlay();
        break;
      case "dlHide":
        closeOverlay();
        if (dlStage === "running") dlPill.classList.remove("hide");
        break;
      case "toTitle":
        if (S.playing) autoSave();
        showTitle();
        break;
      case "closeAll":
        closeOverlay();
        break;
    }
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) return;
    handleAct(el.dataset.act);
  });

  document.querySelector(".mask").addEventListener("click", function () {
    closeOverlay();
  });

  stage.addEventListener("click", onStageTap);

  /* 轻触继续：卡片淡出、正文淡入，不再硬切 */
  chapterCard.addEventListener("click", function (e) {
    e.stopPropagation();
    if (chapterCard.classList.contains("out")) return;
    var node = NODES[S.nodeId];
    chapterCard.classList.add("out");
    setTimeout(function () {
      chapterCard.classList.add("hide");
      chapterCard.classList.remove("out");
      if (!node || !node.next) return;
      stage.classList.remove("fadein");
      go(node.next);
      // 强制重排后再播放淡入，否则同帧改动不会触发动画
      void stage.offsetWidth;
      stage.classList.add("fadein");
      setTimeout(function () { stage.classList.remove("fadein"); }, 600);
    }, 480);
  });

  document.getElementById("segSpeed").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    settings.speed = b.dataset.v;
    saveSettings();
  });
  document.getElementById("segFont").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    settings.font = b.dataset.v;
    saveSettings();
  });

  document.getElementById("wipe").addEventListener("click", function () {
    confirmBox("清除全部存档？此操作不可撤销。", function () {
      ["1", "2", "3", "auto"].forEach(function (k) { Store.del("save_" + k); });
      closeOverlay();
      toast("存档已清空");
    });
  });

  document.getElementById("confirmYes").addEventListener("click", function () {
    var cb = confirmCb;
    confirmCb = null;
    closeOverlay();
    if (cb) cb();
  });
  document.getElementById("confirmNo").addEventListener("click", function () {
    confirmCb = null;
    closeOverlay();
  });

  /* Android 返回键 */
  window.androidBack = function () {
    if (!overlay.classList.contains("hide")) {
      if (!panelConfirm.classList.contains("hide")) { confirmCb = null; }
      closeOverlay();
      return true;
    }
    if (!screenTitle.classList.contains("hide")) {
      return false;
    }
    if (S.playing) {
      openOverlay(panelPause);
      return true;
    }
    return false;
  };

  if (fbTypes) {
    fbTypes.addEventListener("click", function (e) {
      var b = e.target.closest(".fb-type");
      if (!b) return;
      fbKind = b.dataset.t;
      Array.prototype.forEach.call(fbTypes.children, function (x) {
        x.classList.toggle("on", x === b);
      });
    });
  }
  var fbSendBtn = document.getElementById("fbSend");
  if (fbSendBtn) fbSendBtn.addEventListener("click", submitFeedback);

  var checkBtn = document.getElementById("checkUpd");
  if (checkBtn) {
    checkBtn.addEventListener("click", function () {
      if (dlStage === "running") { toast("正在更新中"); return; }
      if (pendingUpdate) { askUpdate(pendingUpdate); return; }
      checkUpdate(true);
    });
  }

  /* ---------- 启动 ---------- */
  bgA.className = "bg-layer bg-forest on";
  syncSettings();
  showTitle();
  document.getElementById("screen-title").classList.remove("hide");

  setTimeout(function () { checkUpdate(false); }, 2600);

  if (Store.get("save_auto")) {
    var cb = document.querySelector('[data-act="continue"]');
    if (cb) cb.classList.add("primary");
  }
})();
