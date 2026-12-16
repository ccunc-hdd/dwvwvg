const { ref, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, Fragment, renderList, toDisplayString, createVNode, withKeys, normalizeClass, createBlock, createCommentVNode, withCtx, createTextVNode, withDirectives, withModifiers, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "kf-page" };
const _hoisted_2 = { class: "kpi-row" };
const _hoisted_3 = { class: "kpi-value" };
const _hoisted_4 = { class: "kpi-label" };
const _hoisted_5 = { class: "page-grid" };
const _hoisted_6 = { class: "rail" };
const _hoisted_7 = { class: "rail-title" };
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "pick-title" };
const _hoisted_10 = { class: "pick-sub" };
const _hoisted_11 = { class: "content" };
const _hoisted_12 = { class: "toolbar" };
const _hoisted_13 = { key: 1 };
const _hoisted_14 = { class: "pager" };
const _hoisted_15 = { class: "side" };
const _hoisted_16 = { class: "stat-name" };
const _hoisted_17 = { class: "bar" };
const _hoisted_18 = { class: "stat-num" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const CFG = {"table": "lc_kfjd_file", "stageField": null, "stages": [{"label": "全部文件", "value": "", "color": "blue"}], "metricCode": null, "metricParams": null, "metricLabels": [], "listCode": null, "titleKey": null, "statusKey": null, "columns": [{"prop": "file_no", "label": "件号"}, {"prop": "title", "label": "文件题名"}, {"prop": "author", "label": "责任者"}, {"prop": "doc_date", "label": "成文日期"}, {"prop": "archive_no", "label": "所属案卷"}, {"prop": "file_type_name", "label": "文件类型"}], "searchPlaceholder": null, "topActions": null, "rowActions": null, "viewAction": {"label": "查看文件", "kind": "form", "mode": "view", "table": "lc_kfjd_file"}, "listColumns": [], "charts": null, "listUrl": "/api/lc/data-service/kfjd_file_verify_list", "metricUrl": "/api/lc/data-service/kfjd_file_verify_metrics", "statUrl": "/api/lc/data-service/kfjd_file_verify_stat", "leftUrl": "/api/lc/data-service/kfjd_file_verify_archives", "railTitle": "办理阶段", "tip": "按状态分流处理，办完就地刷新。", "listExtra": null};
const rows = ref([]); const total = ref(0); const page = ref(1); const perPage = ref(10);
const keyword = ref(''); const loading = ref(false); const kpis = ref([]);
const leftRows = ref([]); const leftKeyword = ref(''); const currentArchive = ref(null); const currentTitle = ref('');
const stats = ref([]);
const formVisible = ref(false); const formTable = ref('lc_kfjd_file'); const formMode = ref('view');
const formId = ref(null); const formTitle = ref(''); const formKey = ref('');
const formPath = computed(() => '/app/dwvwvg/dynamic/' + formTable.value + '/form');

function dataOf(res) { const d = res && res.data; if (!d) return []; if (Array.isArray(d)) return d; return d.rows || d.records || [] }

async function load() {
  loading.value = true;
  try {
    const payload = { page: page.value, perPage: perPage.value, keyword: keyword.value || null };
    if (currentArchive.value) payload.archiveId = currentArchive.value;
    const res = await request({ url: CFG.listUrl, method: 'post', data: payload });
    const d = res && res.data;
    rows.value = dataOf(res); total.value = (d && (d.total || d.count)) || rows.value.length;
  } catch (e) { ElMessage.error('数据加载失败，请重试'); } finally { loading.value = false; }
}

async function loadLeft() {
  try {
    const res = await request({ url: CFG.leftUrl, method: 'post', data: { page: 1, perPage: 30, keyword: leftKeyword.value || null } });
    leftRows.value = dataOf(res);
  } catch (e) { leftRows.value = []; }
}

async function loadStats() {
  try {
    const res = await request({ url: CFG.statUrl, method: 'post', data: {} });
    stats.value = dataOf(res);
  } catch (e) { stats.value = []; }
}

async function loadMetrics() {
  try {
    const res = await request({ url: CFG.metricUrl, method: 'post', data: CFG.metricParams || {} });
    const d = (res && res.data) || {}; const item = Array.isArray(d) ? (d[0] || {}) : d;
    kpis.value = CFG.metricLabels.map(x => ({ label: x.label, value: item[x.key] ?? 0 }));
  } catch (e) { kpis.value = CFG.metricLabels.map(x => ({ label: x.label, value: 0 })); }
}

function barWidth(s) { const max = Math.max(...stats.value.map(x => Number(x.file_count || 0)), 1); return Math.round((Number(s.file_count || 0) / max) * 100) + '%' }
function pickArchive(r) { currentArchive.value = r.id; currentTitle.value = r.title; page.value = 1; load(); }
function reset() { keyword.value = ''; leftKeyword.value = ''; currentArchive.value = null; currentTitle.value = ''; page.value = 1; load(); loadLeft(); }
function refresh() { load(); loadMetrics(); loadStats(); }
function openForm(table, mode, id, label) { formTable.value = table; formMode.value = mode; formId.value = id || null; formTitle.value = label; formKey.value = table + '-' + mode + '-' + (id || 'new') + '-' + Date.now(); formVisible.value = true; }
function onFormSuccess() { formVisible.value = false; refresh(); }
onMounted(async () => { await loadMetrics(); await loadLeft(); await loadStats(); await load(); });

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_link = resolveComponent("el-link");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_DynamicRenderer = resolveComponent("DynamicRenderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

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
      createElementVNode("aside", _hoisted_6, [
        createElementVNode("div", _hoisted_7, toDisplayString(CFG.railTitle), 1),
        createVNode(_component_el_input, {
          modelValue: leftKeyword.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((leftKeyword).value = $event)),
          placeholder: "搜索案卷题名或档号",
          clearable: "",
          size: "small",
          style: {"margin-bottom":"10px"},
          onKeyup: withKeys(loadLeft, ["enter"])
        }, null, 8, ["modelValue"]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(leftRows.value, (r) => {
          return (openBlock(), createElementBlock("div", {
            key: r.id,
            class: normalizeClass(["pick-card", { active: currentArchive.value === r.id }]),
            onClick: $event => (pickArchive(r))
          }, [
            createElementVNode("div", _hoisted_9, toDisplayString(r.title), 1),
            createElementVNode("div", _hoisted_10, toDisplayString(r.archive_no) + " · " + toDisplayString(r.open_status), 1)
          ], 10, _hoisted_8))
        }), 128)),
        (!leftRows.value.length)
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "暂无案卷",
              "image-size": 70
            }))
          : createCommentVNode("", true)
      ]),
      createElementVNode("section", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
            placeholder: CFG.searchPlaceholder,
            clearable: "",
            style: {"width":"240px"},
            onKeyup: withKeys(load, ["enter"])
          }, null, 8, ["modelValue", "placeholder"]),
          createVNode(_component_el_button, {
            type: "primary",
            onClick: load
          }, {
            default: withCtx(() => [...(_cache[5] || (_cache[5] = [
              createTextVNode("查询", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_button, { onClick: reset }, {
            default: withCtx(() => [...(_cache[6] || (_cache[6] = [
              createTextVNode("重置", -1)
            ]))]),
            _: 1
          }),
          _cache[7] || (_cache[7] = createElementVNode("span", { class: "gap" }, null, -1)),
          createVNode(_component_el_tag, {
            type: "info",
            effect: "plain"
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(currentTitle.value || '全部案卷'), 1)
            ]),
            _: 1
          })
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: rows.value,
          border: "",
          stripe: "",
          height: "100%",
          class: "tbl"
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(CFG.columns, (c, idx) => {
              return (openBlock(), createBlock(_component_el_table_column, {
                key: c.prop,
                prop: c.prop,
                label: c.label,
                "min-width": c.width || 130,
                "show-overflow-tooltip": ""
              }, {
                default: withCtx((scope) => [
                  (idx === 0)
                    ? (openBlock(), createBlock(_component_el_link, {
                        key: 0,
                        type: "primary",
                        onClick: withModifiers($event => (openForm('lc_kfjd_file', 'view', scope.row.id, '文件详情')), ["stop"])
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(scope.row[c.prop]), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]))
                    : (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(scope.row[c.prop] === null || scope.row[c.prop] === '' ? '—' : scope.row[c.prop]), 1))
                ]),
                _: 2
              }, 1032, ["prop", "label", "min-width"]))
            }), 128)),
            createVNode(_component_el_table_column, {
              label: "操作",
              width: "160",
              fixed: "right"
            }, {
              default: withCtx((scope) => [
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: withModifiers($event => (openForm('lc_kfjd_file', 'view', scope.row.id, '文件详情')), ["stop"])
                }, {
                  default: withCtx(() => [...(_cache[8] || (_cache[8] = [
                    createTextVNode("查看文件", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, loading.value]
        ]),
        createElementVNode("div", _hoisted_14, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((page).value = $event)),
            "page-size": perPage.value,
            "onUpdate:pageSize": _cache[3] || (_cache[3] = $event => ((perPage).value = $event)),
            total: total.value,
            "page-sizes": [10, 20, 50],
            layout: "total, sizes, prev, pager, next",
            onChange: load
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("aside", _hoisted_15, [
        _cache[9] || (_cache[9] = createElementVNode("div", { class: "rail-title" }, "文件类型统计", -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(stats.value, (s) => {
          return (openBlock(), createElementBlock("div", {
            key: s.file_type_name,
            class: "stat-row"
          }, [
            createElementVNode("span", _hoisted_16, toDisplayString(s.file_type_name || '未分类'), 1),
            createElementVNode("div", _hoisted_17, [
              createElementVNode("i", {
                style: normalizeStyle({ width: barWidth(s) })
              }, null, 4)
            ]),
            createElementVNode("span", _hoisted_18, toDisplayString(s.file_count), 1)
          ]))
        }), 128)),
        (!stats.value.length)
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "暂无统计",
              "image-size": 70
            }))
          : createCommentVNode("", true),
        _cache[10] || (_cache[10] = createElementVNode("div", { class: "rail-tip" }, "缺附件件数按类型汇总，用于判断哪类文件缺失最多。", -1))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formVisible.value,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((formVisible).value = $event)),
      title: formTitle.value,
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      onClosed: refresh
    }, {
      default: withCtx(() => [
        (formVisible.value)
          ? (openBlock(), createBlock(_component_DynamicRenderer, {
              key: formKey.value,
              path: formPath.value,
              id: formId.value,
              mode: formMode.value,
              onSuccess: onFormSuccess
            }, null, 8, ["path", "id", "mode"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7b56ecbf"]]);

export { Page, Page as default };
