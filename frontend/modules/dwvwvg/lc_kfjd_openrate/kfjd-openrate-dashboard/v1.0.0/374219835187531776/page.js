const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, toDisplayString, unref, normalizeClass, createVNode, withCtx, createBlock  } = window.__HC_VUE__ || {};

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
const _hoisted_7 = {
  key: 0,
  class: "chart-card wide"
};
const _hoisted_8 = { class: "graph-bar" };
const _hoisted_9 = { class: "graph-tip" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const CFG = {"table": "lc_kfjd_openrate", "stageField": null, "stages": [], "metricCode": null, "metricParams": null, "metricLabels": [], "listCode": null, "titleKey": null, "statusKey": null, "columns": [], "searchPlaceholder": null, "topActions": null, "rowActions": null, "viewAction": null, "listColumns": [], "charts": [{"title": "分全宗开放率", "code": "kfjd_openrate_fonds", "kind": "bar", "x": "fonds_name", "ys": [["open_rate", "开放率%"]], "span": 2, "layout": "wide", "url": "/api/lc/data-service/kfjd_openrate_fonds"}, {"title": "划控理由结构", "code": "kfjd_openrate_reason", "kind": "pie", "x": "reason_name", "ys": [["reason_count", "件数"]], "span": 1, "url": "/api/lc/data-service/kfjd_openrate_reason"}, {"title": "年度开放率趋势", "code": "kfjd_openrate_trend", "kind": "line", "x": "year_num", "ys": [["avg_open_rate", "平均开放率%"]], "span": 1, "url": "/api/lc/data-service/kfjd_openrate_trend"}], "graph": true, "graphTable": null, "graphField": null, "listUrl": "", "metricUrl": "/api/lc/data-service/kfjd_openrate_metrics", "statUrl": "", "leftUrl": "", "railTitle": "办理阶段", "tip": "按状态分流处理，办完就地刷新。", "listExtra": null};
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
const graphRows = ref([]);
const graphId = ref('');
async function loadGraphRows() {
  const res = await request({ url: '/lowCode/data/' + CFG.graphTable + '/list', method: 'get', params: { page: 1, perPage: 50 } }).catch(() => null);
  const d = res && res.data;
  graphRows.value = Array.isArray(d) ? d : ((d && (d.rows || d.records)) || []);
  if (!graphId.value && graphRows.value.length) graphId.value = graphRows.value[0].id;
}
function onGraphSaved() { ElMessage.success('分析画布已保存'); }
async function loadMetrics() {
  try {
    const res = await request({ url: CFG.metricUrl, method: 'post', data: CFG.metricParams || {} });
    const d = (res && res.data) || {}; const item = Array.isArray(d) ? (d[0] || {}) : d;
    kpis.value = CFG.metricLabels.map(x => ({ label: x.label, value: item[x.key] ?? 0 }));
  } catch (e) { kpis.value = CFG.metricLabels.map(x => ({ label: x.label, value: 0 })); }
}
onMounted(async () => {
  await loadMetrics();
  await loadGraphRows();
  const results = await Promise.all(CFG.charts.map(c => request({ url: c.url, method: 'post', data: {} }).catch(() => null)));
  const next = {};
  CFG.charts.forEach((c, i) => { next[c.code] = dataOf(results[i]); });
  data.value = next;
});

return (_ctx, _cache) => {
  const _component_VChart = resolveComponent("VChart");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_LcX6Designer = resolveComponent("LcX6Designer");
  const _component_el_empty = resolveComponent("el-empty");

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
      }), 128)),
      (openBlock(), createElementBlock("div", _hoisted_7, [
            _cache[1] || (_cache[1] = createElementVNode("div", { class: "chart-title" }, "分析画布：拖拽节点、连线后保存到分析记录", -1)),
            createElementVNode("div", _hoisted_8, [
              createVNode(_component_el_select, {
                modelValue: graphId.value,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((graphId).value = $event)),
                placeholder: "选择分析记录",
                filterable: "",
                style: {"width":"360px"}
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(graphRows.value, (r) => {
                    return (openBlock(), createBlock(_component_el_option, {
                      key: r.id,
                      label: r.title,
                      value: r.id
                    }, null, 8, ["label", "value"]))
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"]),
              createElementVNode("span", _hoisted_9, "画布数据写入 " + toDisplayString(CFG.graphTable) + "." + toDisplayString(CFG.graphField), 1)
            ]),
            (graphId.value)
              ? (openBlock(), createBlock(_component_LcX6Designer, {
                  key: 0,
                  "table-name": CFG.graphTable,
                  id: graphId.value,
                  "graph-field": CFG.graphField,
                  title: "开放率分析画布",
                  height: "460px",
                  "show-save": true,
                  onSuccess: onGraphSaved
                }, null, 8, ["table-name", "id", "graph-field"]))
              : (openBlock(), createBlock(_component_el_empty, {
                  key: 1,
                  description: "请先选择一条分析记录",
                  "image-size": 70
                }))
          ]))
        
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b0899218"]]);

export { Page, Page as default };
