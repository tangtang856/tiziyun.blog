/* tiziyun.blog - Compact Review Portal Vanilla JS (Menu, Search, Filter Pills, View Toggle, Hub Filter) */
(function () {
  var body = document.body;
  var rootPrefix = (body && body.getAttribute("data-root")) || "";

  // 1. Mobile Menu Toggle
  var menuBtn = document.getElementById("menuToggle");
  var mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // 2. Global Search Drawer & Contact Panel (mutually exclusive)
  var searchBtn = document.getElementById("searchToggle");
  var searchPanel = document.getElementById("searchPanel");
  var searchInput = document.getElementById("siteSearchInput");
  var searchResults = document.getElementById("siteSearchResults");
  var contactBtn = document.getElementById("contactToggle");
  var contactPanel = document.getElementById("contactPanel");
  var contactCloseBtn = document.getElementById("contactCloseBtn");

  function renderResults(query) {
    if (!searchResults || !window.TIZIYUN_SEARCH_INDEX) return;
    var q = (query || "").trim().toLowerCase();
    var items = window.TIZIYUN_SEARCH_INDEX;
    var matched = q
      ? items.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(q) !== -1 ||
            item.keywords.toLowerCase().indexOf(q) !== -1 ||
            item.category.toLowerCase().indexOf(q) !== -1
          );
        })
      : items.slice(0, 6);

    searchResults.innerHTML = "";
    if (matched.length === 0) {
      var empty = document.createElement("p");
      empty.className = "card-meta";
      empty.textContent = "未找到匹配页面，可尝试搜索：微风网络、飞V、IEPL、VLESS、ChatGPT、OpenWrt。";
      searchResults.appendChild(empty);
      return;
    }

    matched.slice(0, 12).forEach(function (item) {
      var a = document.createElement("a");
      a.className = "search-result-item";
      a.href = rootPrefix + item.path;

      var left = document.createElement("span");
      left.textContent = item.title;

      var badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = item.category;

      a.appendChild(left);
      a.appendChild(badge);
      searchResults.appendChild(a);
    });
  }

  if (searchBtn && searchPanel) {
    searchBtn.addEventListener("click", function () {
      if (contactPanel && contactPanel.classList.contains("is-open")) {
        contactPanel.classList.remove("is-open");
        if (contactBtn) contactBtn.setAttribute("aria-expanded", "false");
      }
      var isOpen = searchPanel.classList.toggle("is-open");
      searchBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (isOpen && searchInput) {
        searchInput.focus();
        renderResults(searchInput.value);
      }
    });
  }

  if (contactBtn && contactPanel) {
    contactBtn.addEventListener("click", function () {
      if (searchPanel && searchPanel.classList.contains("is-open")) {
        searchPanel.classList.remove("is-open");
        if (searchBtn) searchBtn.setAttribute("aria-expanded", "false");
      }
      var isOpen = contactPanel.classList.toggle("is-open");
      contactBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  if (contactCloseBtn && contactPanel) {
    contactCloseBtn.addEventListener("click", function () {
      contactPanel.classList.remove("is-open");
      if (contactBtn) contactBtn.setAttribute("aria-expanded", "false");
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (contactPanel && contactPanel.classList.contains("is-open")) {
        contactPanel.classList.remove("is-open");
        if (contactBtn) contactBtn.setAttribute("aria-expanded", "false");
      }
      if (searchPanel && searchPanel.classList.contains("is-open")) {
        searchPanel.classList.remove("is-open");
        if (searchBtn) searchBtn.setAttribute("aria-expanded", "false");
      }
    }
  });

  // Copy contact handle helper (works over HTTPS and file://)
  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-copy-text]") : null;
    if (!btn) return;
    var val = btn.getAttribute("data-copy-text") || "";
    if (!val) return;
    var orig = btn.getAttribute("data-orig-label") || btn.textContent;
    btn.setAttribute("data-orig-label", orig);

    function markCopied() {
      btn.textContent = "已复制 ✓";
      setTimeout(function () {
        btn.textContent = orig;
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(markCopied).catch(function () {
        fallbackCopy(val);
        markCopied();
      });
    } else {
      fallbackCopy(val);
      markCopied();
    }
  });

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (err) {}
    document.body.removeChild(ta);
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
  }

  // 3. Portal Filter Pills + Hub Keyword Filter (supports multiple independent sections)
  var filterContainers = document.querySelectorAll("[data-portal-scope]");
  filterContainers.forEach(function (scope) {
    var currentTag = "all";
    var currentText = "";
    var pills = scope.querySelectorAll("[data-filter-tag]");
    var items = scope.querySelectorAll("[data-tags]");
    var textInput = scope.querySelector("[data-hub-filter-input]");
    var countEl = scope.querySelector("[data-filter-count]");

    function applyFilters() {
      var visibleCount = 0;
      var countedIds = {};
      items.forEach(function (el) {
        var tags = (el.getAttribute("data-tags") || "").toLowerCase().split(/\s+/);
        var hay = (el.getAttribute("data-search") || el.textContent || "").toLowerCase();
        var tagOk = currentTag === "all" || tags.indexOf(currentTag) !== -1;
        var textOk = !currentText || hay.indexOf(currentText) !== -1;
        if (tagOk && textOk) {
          el.classList.remove("is-hidden");
          var uid = el.getAttribute("data-item-id") || String(visibleCount);
          if (!countedIds[uid]) {
            countedIds[uid] = true;
            visibleCount += 1;
          }
        } else {
          el.classList.add("is-hidden");
        }
      });
      if (countEl) {
        countEl.textContent = "当前显示 " + visibleCount + " 项";
      }
    }

    pills.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTag = (btn.getAttribute("data-filter-tag") || "all").toLowerCase();
        pills.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        applyFilters();
      });
    });

    if (textInput) {
      textInput.addEventListener("input", function () {
        currentText = (textInput.value || "").trim().toLowerCase();
        applyFilters();
      });
    }

    // 4. Table <-> Card (or Grid <-> List) View Switcher inside same scope
    var viewBtns = scope.querySelectorAll("[data-view-btn]");
    var viewPanels = scope.querySelectorAll("[data-view-panel]");
    viewBtns.forEach(function (vbtn) {
      vbtn.addEventListener("click", function () {
        var target = vbtn.getAttribute("data-view-btn");
        viewBtns.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        vbtn.classList.add("is-active");
        vbtn.setAttribute("aria-pressed", "true");
        viewPanels.forEach(function (panel) {
          if (panel.getAttribute("data-view-panel") === target) {
            panel.classList.remove("is-hidden");
          } else {
            panel.classList.add("is-hidden");
          }
        });
      });
    });
  });
})();
