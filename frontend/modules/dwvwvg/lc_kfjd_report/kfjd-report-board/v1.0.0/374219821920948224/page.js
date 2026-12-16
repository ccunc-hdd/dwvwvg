const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, toDisplayString, unref, normalizeClass, createVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "dash" };
const _hoisted_2 = { class: "kpi-row" };
const _hoisted_3 = { class: "kpi-value" };
const _hoisted_4 = { class: "kpi-label" };
const _hoisted_5 = { class: "grid" };
const _hoisted_6 = { class: "chart-title" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const CFG = {"table": "lc_kfjd_report", "stageField": null, "stages": [], "metricCode": null, "metricParams": null, "metricLabels": [], "listCode": null, "titleKey": null, "statusKey": null, "columns": [], "searchPlaceholder": null, "topActions": null, "rowActions": null, "viewAction": null, "listColumns": [], "charts": [{"title": "报批批次按月走势", "code": "kfjd_report_board_month", "kind": "line", "x": "month_key", "ys": [["volume_total", "报批卷数"], ["open_total", "开放卷数"]], "span": 2, "layout": "wide", "url": "/api/lc/data-service/kfjd_report_board_month"}, {"title": "报批状态结构", "code": "kfjd_report_board_result", "kind": "pie", "x": "status_name", "ys": [["report_count", "批次数"]], "span": 1, "url": "/api/lc/data-service/kfjd_report_board_result"}, {"title": "在办时长分布", "code": "kfjd_report_board_duration", "kind": "bar", "x": "report_batch", "ys": [["duration_days", "在办天数"]], "span": 1, "url": "/api/lc/data-service/kfjd_report_board_duration"}], "listUrl": "", "metricUrl": "/api/lc/data-service/kfjd_report_board_metrics", "statUrl": "", "leftUrl": "", "railTitle": "办理阶段", "tip": "按状态分流处理，办完就地刷新。", "listExtra": null};
const kpis = ref([]);
const data = ref({});
const charts = CFG.charts.map(c => ({ title: c.title, layout: c.layout }));
function dataOf(res) { const d = res && res.data; if (!d) return []; if (Array.isArray(d)) return d; return d.rows || d.records || [] }
function buildOption(c) {
  const rows = data.value[c.code] || [];
  const labels = rows.map(r => r[c.x] === null || r[c.x] === undefined ? '—' : String(r[c.x]));
  if (c.kind === 'pie') {
    return { tooltip: { trigger: 'item' }, legend: { right: 10, top: 10, orient: 'vertical' },
      series: [{ type: 'pie', radius: ['44%', '70%'], center: ['40%', '54%'],
        data: rows.map(r => ({ name: String(r[c.x] ?? '—'), value: Number(r[c.ys[0][0]] || 0) })), label: { fontSize: 12 } }] }
  }
  return {
    tooltip: { trigger: 'axis' }, legend: { top: 4 },
    grid: { left: 48, right: 24, top: 40, bottom: 40 },
    xAxis: { type: 'category', data: labels, axisLabel: { interval: 0, rotate: labels.length > 8 ? 30 : 0 } },
    yAxis: { type: 'value' },
    series: c.ys.map(([key, name]) => ({ name, type: c.kind === 'bar' ? 'bar' : 'line', smooth: true, barMaxWidth: 26,
      areaStyle: c.kind === 'line' ? { opacity: .08 } : undefined, data: rows.map(r => Number(r[key] || 0)) }))
  }
}
const options = computed(() => CFG.charts.map(c => buildOption(c)));
async function loadMetrics() {
  try {
    const res = await request({ url: CFG.metricUrl, method: 'post', data: CFG.metricParams || {} });
    const d = (res && res.data) || {}; const item = Array.isArray(d) ? (d[0] || {}) : d;
    kpis.value = CFG.metricLabels.map(x => ({ label: x.label, value: item[x.key] ?? 0 }));
  } catch (e) { kpis.value = CFG.metricLabels.map(x => ({ label: x.label, value: 0 })); }
}
onMounted(async () => {
  await loadMetrics();
  const results = await Promise.all(CFG.charts.map(c => request({ url: c.url, method: 'post', data: {} }).catch(() => null)));
  const next = {};
  CFG.charts.forEach((c, i) => { next[c.code] = dataOf(results[i]); });
  data.value = next;
});

return (_ctx, _cache) => {
  const _component_VChart = resolveComponent("VChart");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (k) => {
        return (openBlock(), createElementBlock("div", {
          key: k.label,
          class: "kpi-card"
        }, [
          createElementVNode("div", _hoisted_3, toDisplayString(k.value), 1),
          createElementVNode("div", _hoisted_4, toDisplayString(k.label), 1)
        ]))
      }), 128))
    ]),
    createElementVNode("div", _hoisted_5, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(charts), (c, i) => {
        return (openBlock(), createElementBlock("div", {
          key: c.title,
          class: normalizeClass(["chart-card", { wide: c.layout === 'wide' }])
        }, [
          createElementVNode("div", _hoisted_6, toDisplayString(c.title), 1),
          createVNode(_component_VChart, {
            option: options.value[i],
            autoresize: "",
            class: "chart"
          }, null, 8, ["option"])
        ], 2))
      }), 128))
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-4faf4d4a"]]);

export { Page, Page as default };
