/* tiziyun.blog - Lightweight Vanilla JS for Navigation & Site Search (Zero frameworks) */
(function () {
  var body = document.body;
  var rootPrefix = (body && body.getAttribute("data-root")) || "";

  // Mobile Menu Toggle
  var menuBtn = document.getElementById("menuToggle");
  var mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // Search Drawer Toggle
  var searchBtn = document.getElementById("searchToggle");
  var searchPanel = document.getElementById("searchPanel");
  var searchInput = document.getElementById("siteSearchInput");
  var searchResults = document.getElementById("siteSearchResults");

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
      empty.textContent = "未找到匹配页面，可尝试搜索：机场推荐、性价比、IEPL、Windows、Clash、VPN。";
      searchResults.appendChild(empty);
      return;
    }

    matched.slice(0, 10).forEach(function (item) {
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
      var isOpen = searchPanel.classList.toggle("is-open");
      searchBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (isOpen && searchInput) {
        searchInput.focus();
        renderResults(searchInput.value);
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
  }
})();
