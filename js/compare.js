/* tiziyun.blog - Interactive Airport Comparison & Per-GB Cost Calculator */
(function () {
  var body = document.body;
  var rootPrefix = (body && body.getAttribute("data-root")) || "";

  // 1. Per-GB Cost Calculator (Available on /ranking/value/ and /compare/)
  var calcPrice = document.getElementById("calcPrice");
  var calcTraffic = document.getElementById("calcTraffic");
  var calcMultiplier = document.getElementById("calcMultiplier");
  var calcCycle = document.getElementById("calcCycle");
  var calcResult = document.getElementById("calcResult");

  function updateCalculator() {
    if (!calcPrice || !calcTraffic || !calcMultiplier || !calcCycle || !calcResult) return;
    var price = parseFloat(calcPrice.value);
    var traffic = parseFloat(calcTraffic.value);
    var mult = parseFloat(calcMultiplier.value);
    var cycleMonths = parseFloat(calcCycle.value);

    if (!(price > 0) || !(traffic > 0) || !(mult > 0) || !(cycleMonths > 0)) {
      calcResult.textContent = "请输入大于 0 的有效数值进行换算。";
      return;
    }

    var effectiveTraffic = traffic / mult;
    var costPerGb = price / effectiveTraffic;
    var monthlyPrice = price / cycleMonths;
    var monthlyTraffic = effectiveTraffic / cycleMonths;

    calcResult.innerHTML =
      "<strong>实际可用流量：</strong>" +
      effectiveTraffic.toFixed(1) +
      " GB &nbsp;|&nbsp; <strong>实际每 GB 成本：</strong>¥" +
      costPerGb.toFixed(3) +
      " / GB &nbsp;|&nbsp; <strong>折合月均花费：</strong>¥" +
      monthlyPrice.toFixed(2) +
      " / 月（约 " +
      monthlyTraffic.toFixed(1) +
      " GB/月）";
  }

  [calcPrice, calcTraffic, calcMultiplier, calcCycle].forEach(function (el) {
    if (el) el.addEventListener("input", updateCalculator);
    if (el) el.addEventListener("change", updateCalculator);
  });
  updateCalculator();

  // 2. Airport Comparison Matrix (2-4 selections from unified AIRPORTS dataset)
  var data = window.TIZIYUN_AIRPORTS || [];
  var selectEl = document.getElementById("compareAddSelect");
  var addBtn = document.getElementById("compareAddBtn");
  var chipsWrap = document.getElementById("compareChips");
  var tableWrap = document.getElementById("compareTableWrap");
  var emptyState = document.getElementById("compareEmptyState");

  if (!selectEl || !tableWrap || !chipsWrap || data.length === 0) return;

  var selectedIds = data.slice(0, 3).map(function (a) {
    return a.id;
  });

  function populateOptions() {
    selectEl.innerHTML = "";
    data.forEach(function (item) {
      var opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = item.name;
      selectEl.appendChild(opt);
    });
  }

  function renderChips() {
    chipsWrap.innerHTML = "";
    selectedIds.forEach(function (id) {
      var item = data.find(function (x) {
        return x.id === id;
      });
      if (!item) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-remove";
      btn.setAttribute("data-id", id);
      btn.textContent = item.name + " ×";
      btn.title = "移除对比项";
      btn.addEventListener("click", function () {
        selectedIds = selectedIds.filter(function (x) {
          return x !== id;
        });
        renderAll();
      });
      chipsWrap.appendChild(btn);
    });
  }

  function getMonthlyPlan(airport) {
    if (!airport.plans || airport.plans.length === 0) return null;
    return (
      airport.plans.find(function (p) {
        return p.billingCycle === "monthly";
      }) || airport.plans[0]
    );
  }

  function formatPlanPrice(airport) {
    if (airport.startingBillingNote) {
      return airport.startingBillingNote;
    }
    if (typeof airport.startingPrice === "number" && airport.currency) {
      return "¥" + airport.startingPrice + "/月";
    }
    return "尚未核实";
  }

  function formatPlanTraffic(airport) {
    var p = getMonthlyPlan(airport);
    if (p && p.verified && typeof p.trafficGb === "number") {
      return p.trafficGb + " GB（" + p.name + "）";
    }
    return "尚未核实";
  }

  function formatCostPerGb(airport) {
    var p = getMonthlyPlan(airport);
    if (
      p &&
      p.verified &&
      typeof p.price === "number" &&
      typeof p.trafficGb === "number" &&
      p.trafficGb > 0
    ) {
      var unit = (p.price / p.trafficGb).toFixed(3);
      return "约 ¥" + unit + " / GB（1x 基准）";
    }
    return "尚未核实";
  }

  function renderTable() {
    var selected = selectedIds
      .map(function (id) {
        return data.find(function (x) {
          return x.id === id;
        });
      })
      .filter(Boolean);

    if (selected.length < 2) {
      tableWrap.innerHTML = "";
      if (emptyState) emptyState.style.display = "block";
      return;
    }
    if (emptyState) emptyState.style.display = "none";

    var rows = [
      {
        label: "核验状态",
        fn: function (a) {
          return a.testStatus === "tested"
            ? "已实测"
            : a.testStatus === "official-data"
              ? "公开/参考资费（待站内测速）"
              : "尚未核实";
        }
      },
      {
        label: "线路架构",
        fn: function (a) {
          return a.lineType;
        }
      },
      {
        label: "起步价格",
        fn: formatPlanPrice
      },
      {
        label: "月付基准流量",
        fn: formatPlanTraffic
      },
      {
        label: "每 GB 成本（月付基准）",
        fn: formatCostPerGb
      },
      {
        label: "节点地区",
        fn: function (a) {
          return a.regions.join("、");
        }
      },
      {
        label: "支持协议",
        fn: function (a) {
          return a.protocols.join("、");
        }
      },
      {
        label: "设备限制",
        fn: function (a) {
          return a.deviceLimit || "尚未核实";
        }
      },
      {
        label: "AI 支持说明",
        fn: function (a) {
          return (a.aiSupport || ["尚未核实"]).join("、");
        }
      },
      {
        label: "流媒体支持",
        fn: function (a) {
          return (a.streamingSupport || ["尚未核实"]).join("、");
        }
      },
      {
        label: "核心优势",
        fn: function (a) {
          return a.advantages.join("；");
        }
      },
      {
        label: "注意事项与缺点",
        fn: function (a) {
          return a.disadvantages.join("；");
        }
      },
      {
        label: "详情与官方入口",
        isHtml: true,
        fn: function (a) {
          var links =
            '<a href="' +
            rootPrefix +
            "airport/" +
            a.slug +
            '/index.html">档案</a> · <a href="' +
            rootPrefix +
            "review/" +
            a.slug +
            '/index.html">评测</a>';
          if (a.affiliateUrl) {
            links +=
              ' · <a href="' +
              a.affiliateUrl +
              '" target="_blank" rel="noopener noreferrer nofollow sponsored"><strong>前往官网 ↗</strong></a>';
          }
          return links;
        }
      }
    ];

    var html = "<table><thead><tr><th>比较维度</th>";
    selected.forEach(function (a) {
      html += "<th>" + a.name + "</th>";
    });
    html += "</tr></thead><tbody>";

    rows.forEach(function (row) {
      html += "<tr><td><strong>" + row.label + "</strong></td>";
      selected.forEach(function (a) {
        var val = row.fn(a);
        html += "<td>" + val + "</td>";
      });
      html += "</tr>";
    });

    html += "</tbody></table>";
    tableWrap.innerHTML = html;
  }

  function renderAll() {
    renderChips();
    renderTable();
  }

  if (addBtn) {
    addBtn.addEventListener("click", function () {
      var val = selectEl.value;
      if (!val) return;
      if (selectedIds.indexOf(val) !== -1) return;
      if (selectedIds.length >= 4) {
        alert("最多支持同时对比 4 家机场档案，请先移除一个后再添加。");
        return;
      }
      selectedIds.push(val);
      renderAll();
    });
  }

  populateOptions();
  renderAll();
})();
