const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, createElementVNode, Fragment, renderList, toDisplayString, createCommentVNode, normalizeClass, withCtx, createTextVNode, createBlock, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-focus" };
const _hoisted_2 = { class: "m-body" };
const _hoisted_3 = {
  key: 0,
  class: "m-kpis"
};
const _hoisted_4 = { class: "m-chart-title" };
const _hoisted_5 = { class: "m-tabs" };
const _hoisted_6 = ["onClick"];
const _hoisted_7 = {
  key: 0,
  class: "m-list"
};
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "m-card-head" };
const _hoisted_10 = { class: "m-card-meta" };
const _hoisted_11 = { class: "m-card-actions" };
const _hoisted_12 = { class: "m-pager" };
const _hoisted_13 = { class: "m-form-wrap" };
const _hoisted_14 = { class: "m-form-wrap" };
const _hoisted_15 = { class: "m-list-title" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { showToast  } = window.vant || {};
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

const CFG = {"table": "lc_kfjd_report", "stageField": null, "stages": [], "metricLabels": [], "titleKey": null, "statusKey": null, "columns": [], "searchPlaceholder": null, "rowActions": null, "charts": [{"title": "报批批次按月走势", "code": "kfjd_report_board_month", "kind": "line", "x": "month_key", "ys": [["volume_total", "报批卷数"], ["open_total", "开放卷数"]], "span": 2, "layout": "wide", "url": "/api/lc/data-service/kfjd_report_board_month"}, {"title": "报批状态结构", "code": "kfjd_report_board_result", "kind": "pie", "x": "status_name", "ys": [["report_count", "批次数"]], "span": 1, "url": "/api/lc/data-service/kfjd_report_board_result"}, {"title": "在办时长分布", "code": "kfjd_report_board_duration", "kind": "bar", "x": "report_batch", "ys": [["duration_days", "在办天数"]], "span": 1, "url": "/api/lc/data-service/kfjd_report_board_duration"}], "name": "报批进度看板", "listUrl": "", "metricUrl": "/api/lc/data-service/kfjd_report_board_metrics"};
const SERVICE_URLS = {"kfjd_report_board_metrics": "/api/lc/data-service/kfjd_report_board_metrics", "kfjd_report_board_month": "/api/lc/data-service/kfjd_report_board_month", "kfjd_report_board_result": "/api/lc/data-service/kfjd_report_board_result", "kfjd_report_board_duration": "/api/lc/data-service/kfjd_report_board_duration"};
const rows = ref([]); const total = ref(0); const page = ref(1); const perPage = ref(10);
const keyword = ref(''); const stage = ref(''); const kpis = ref([]);
const formVisible = ref(false); const formTable = ref(CFG.table); const formMode = ref('view');
const formId = ref(null); const formKey = ref('');
const listVisible = ref(false); const listRows = ref([]); const listTitle = ref(''); const listService = ref(''); const listParam = ref(''); const listValue = ref('');
const data = ref({});
const formPath = computed(() => '/app/dwvwvg/dynamic/' + formTable.value + '/form');
const metaColumns = computed(() => CFG.columns.filter(x => x.prop !== CFG.titleKey && x.prop !== CFG.statusKey).slice(0, 4));
function dataOf(res) { const d = res && res.data; if (!d) return []; return Array.isArray(d) ? d : (d.rows || d.records || []) }

async function load() {
  const payload = { page: page.value, perPage: perPage.value, keyword: keyword.value || null };
  const res = await request({ url: CFG.listUrl, method: 'post', data: payload }).catch(() => null);
  rows.value = dataOf(res); total.value = (res && res.data && res.data.total) || rows.value.length;
}
async function loadMetrics() {
  try {
    const res = await request({ url: CFG.metricUrl, method: 'post', data: {} });
    const d = (res && res.data) || {}; const item = Array.isArray(d) ? (d[0] || {}) : d;
    kpis.value = CFG.metricLabels.map(x => ({ label: x.label, value: item[x.key] ?? 0 }));
  } catch (e) { kpis.value = []; }
}
function buildOption(c) {
  const list = data.value[c.code] || [];
  if (c.kind === 'pie') {
    return { tooltip: { trigger: 'item' }, legend: { bottom: 0 },
      series: [{ type: 'pie', radius: ['42%', '66%'], data: list.map(r => ({ name: String(r[c.x] ?? '—'), value: Number(r[c.ys[0][0]] || 0) })) }] }
  }
  return { tooltip: { trigger: 'axis' }, legend: { top: 0 }, grid: { left: 40, right: 12, top: 34, bottom: 34 },
    xAxis: { type: 'category', data: list.map(r => String(r[c.x] ?? '')) }, yAxis: { type: 'value' },
    series: c.ys.map(([k, n]) => ({ name: n, type: c.kind === 'bar' ? 'bar' : 'line', smooth: true, data: list.map(r => Number(r[k] || 0)) })) }
}
const options = computed(() => (CFG.charts || []).map(c => buildOption(c)));
async function loadCharts() {
  const results = await Promise.all((CFG.charts || []).map(c => request({ url: c.url, method: 'post', data: {} }).catch(() => null)));
  const next = {}
  ;(CFG.charts || []).forEach((c, i) => { next[c.code] = dataOf(results[i]); });
  data.value = next;
}
function switchStage(v) { stage.value = v; page.value = 1; load(); }
function openView(row) { openForm(CFG.table, 'view', row.id); }
function openForm(table, mode, id, label) {
  formTable.value = table; formMode.value = mode; formId.value = id || null;
  formKey.value = table + '-' + mode + '-' + (id || 'new') + '-' + Date.now(); formVisible.value = true;
}
function runAction(a, row) {
  if (a.kind === 'confirm') {
    openForm(a.table || CFG.table, 'edit', row.id, a.label);
    return
  }
  if (a.kind === 'list') {
    listService.value = a.service; listParam.value = a.param; listValue.value = row.id;
    listTitle.value = a.title; listVisible.value = true;
    loadList(); return
  }
  openForm(a.table || CFG.table, a.mode || 'view', row ? row.id : null, a.label);
}
async function loadList() {
  const payload = { page: 1, perPage: 20 }; payload[listParam.value] = listValue.value;
  const res = await request({ url: SERVICE_URLS[listService.value], method: 'post', data: payload }).catch(() => null);
  listRows.value = dataOf(res);
}
function onFormSuccess() { formVisible.value = false; showToast('已保存'); if (!(CFG.charts || []).length) load(); loadMetrics(); }
onMounted(async () => { await loadMetrics(); if ((CFG.charts || []).length) { await loadCharts(); } else { await load(); } });

return (_ctx, _cache) => {
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_VChart = resolveComponent("VChart");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_tag = resolveComponent("van-tag");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_empty = resolveComponent("van-empty");
  const _component_van_pagination = resolveComponent("van-pagination");
  const _component_DynamicRenderer = resolveComponent("DynamicRenderer");
  const _component_van_popup = resolveComponent("van-popup");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: CFG.name,
      fixed: "",
      placeholder: ""
    }, null, 8, ["title"]),
    createElementVNode("div", _hoisted_2, [
      (kpis.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (k) => {
              return (openBlock(), createElementBlock("div", {
                key: k.label,
                class: "m-kpi"
              }, [
                createElementVNode("b", null, toDisplayString(k.value), 1),
                createElementVNode("span", null, toDisplayString(k.label), 1)
              ]))
            }), 128))
          ]))
        : createCommentVNode("", true),
      (CFG.charts && CFG.charts.length)
        ? (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(CFG.charts, (c, i) => {
            return (openBlock(), createElementBlock("div", {
              key: c.code,
              class: "m-chart-card"
            }, [
              createElementVNode("div", _hoisted_4, toDisplayString(c.title), 1),
              createVNode(_component_VChart, {
                option: options.value[i],
                autoresize: "",
                class: "m-chart"
              }, null, 8, ["option"])
            ]))
          }), 128))
        : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
            createVNode(_component_van_search, {
              modelValue: keyword.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
              placeholder: CFG.searchPlaceholder,
              onSearch: load
            }, null, 8, ["modelValue", "placeholder"]),
            createElementVNode("div", _hoisted_5, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(CFG.stages, (s) => {
                return (openBlock(), createElementBlock("button", {
                  key: s.value,
                  class: normalizeClass({ active: stage.value === s.value }),
                  onClick: $event => (switchStage(s.value))
                }, toDisplayString(s.label), 11, _hoisted_6))
              }), 128))
            ]),
            (rows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_7, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.id,
                      class: "m-card",
                      onClick: $event => (openView(row))
                    }, [
                      createElementVNode("div", _hoisted_9, [
                        createElementVNode("b", null, toDisplayString(row[CFG.titleKey]), 1),
                        createVNode(_component_van_tag, {
                          plain: "",
                          type: "primary"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row[CFG.statusKey]), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      createElementVNode("div", _hoisted_10, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(metaColumns.value, (c) => {
                          return (openBlock(), createElementBlock("span", {
                            key: c.prop
                          }, toDisplayString(c.label) + "：" + toDisplayString(row[c.prop] === null || row[c.prop] === '' ? '—' : row[c.prop]), 1))
                        }), 128))
                      ]),
                      createElementVNode("div", _hoisted_11, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(CFG.rowActions, (a) => {
                          return (openBlock(), createBlock(_component_van_button, {
                            key: a.label,
                            size: "small",
                            type: "primary",
                            plain: "",
                            onClick: withModifiers($event => (runAction(a, row)), ["stop"])
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(a.label), 1)
                            ]),
                            _: 2
                          }, 1032, ["onClick"]))
                        }), 128))
                      ])
                    ], 8, _hoisted_8))
                  }), 128))
                ]))
              : (openBlock(), createBlock(_component_van_empty, {
                  key: 1,
                  description: "暂无符合条件的数据"
                })),
            createElementVNode("div", _hoisted_12, [
              createVNode(_component_van_pagination, {
                modelValue: page.value,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((page).value = $event)),
                "total-items": total.value,
                "items-per-page": perPage.value,
                onChange: load
              }, null, 8, ["modelValue", "total-items", "items-per-page"])
            ])
          ], 64))
    ]),
    createVNode(_component_van_popup, {
      show: formVisible.value,
      "onUpdate:show": _cache[2] || (_cache[2] = $event => ((formVisible).value = $event)),
      position: "bottom",
      style: { height: '92%' },
      round: "",
      closeable: ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_13, [
          (formVisible.value)
            ? (openBlock(), createBlock(_component_DynamicRenderer, {
                key: formKey.value,
                path: formPath.value,
                id: formId.value,
                mode: formMode.value,
                onSuccess: onFormSuccess
              }, null, 8, ["path", "id", "mode"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: listVisible.value,
      "onUpdate:show": _cache[3] || (_cache[3] = $event => ((listVisible).value = $event)),
      position: "bottom",
      style: { height: '92%' },
      round: "",
      closeable: ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_14, [
          createElementVNode("div", _hoisted_15, toDisplayString(listTitle.value), 1),
          (openBlock(true), createElementBlock(Fragment, null, renderList(listRows.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.id,
              class: "m-sub-card"
            }, [
              createElementVNode("b", null, toDisplayString(r.title || r.file_no), 1),
              createElementVNode("span", null, toDisplayString(r.file_no) + " · " + toDisplayString(r.author || ''), 1)
            ]))
          }), 128)),
          (!listRows.value.length)
            ? (openBlock(), createBlock(_component_van_empty, {
                key: 0,
                description: "暂无记录"
              }))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["show"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-ae16f50c"]]);

export { Page, Page as default };
