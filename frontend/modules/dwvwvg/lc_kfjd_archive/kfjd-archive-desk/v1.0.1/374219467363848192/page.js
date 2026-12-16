const { ref, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, Fragment, renderList, toDisplayString, normalizeClass, createVNode, withKeys, withCtx, createTextVNode, createBlock, withDirectives, withModifiers, createCommentVNode  } = window.__HC_VUE__ || {};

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
const _hoisted_9 = { class: "stage-name" };
const _hoisted_10 = { class: "rail-tip" };
const _hoisted_11 = { class: "content" };
const _hoisted_12 = { class: "toolbar" };
const _hoisted_13 = { key: 1 };
const _hoisted_14 = { class: "pager" };
const _hoisted_15 = { class: "pager" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const CFG = {"table": "lc_kfjd_archive", "stageField": null, "stages": [{"label": "全部", "value": "", "color": "gray"}, {"label": "未鉴定", "value": "未鉴定", "color": "orange"}, {"label": "已开放", "value": "已开放", "color": "green"}, {"label": "控制使用", "value": "控制使用", "color": "red"}, {"label": "延期开放", "value": "延期开放", "color": "blue"}], "metricCode": null, "metricParams": null, "metricLabels": [], "listCode": null, "titleKey": null, "statusKey": null, "columns": [{"prop": "archive_no", "label": "档号"}, {"prop": "title", "label": "案卷题名"}, {"prop": "fonds_name", "label": "所属全宗"}, {"prop": "archive_year", "label": "年度"}, {"prop": "retention_name", "label": "保管期限"}, {"prop": "open_status", "label": "开放状态"}], "searchPlaceholder": null, "topActions": null, "rowActions": null, "viewAction": {"label": "查看案卷", "kind": "form", "mode": "view", "table": "lc_kfjd_archive"}, "listColumns": [], "charts": null, "listUrl": "/api/lc/data-service/kfjd_archive_desk_list", "metricUrl": "/api/lc/data-service/kfjd_archive_desk_metrics", "statUrl": "", "leftUrl": "", "railTitle": "办理阶段", "tip": "按状态分流处理，办完就地刷新。", "listExtra": {"year": null}};
const rows = ref([]);
const total = ref(0);
const page = ref(1);
const perPage = ref(10);
const keyword = ref('');
const stage = ref('');
const loading = ref(false);
const kpis = ref([]);
const formVisible = ref(false);
const formTable = ref(CFG.table);
const formMode = ref('view');
const formId = ref(null);
const formTitle = ref('');
const formKey = ref('');
const listVisible = ref(false);
const listRows = ref([]);
const listTotal = ref(0);
const listPage = ref(1);
const listPerPage = ref(10);
const listTitle = ref('');
const listService = ref('');
const listParamKey = ref('');
const listParamValue = ref('');
const listLoading = ref(false);
const formPath = computed(() => '/app/dwvwvg/dynamic/' + formTable.value + '/form');

function dataOf(res) {
  const d = res && res.data;
  if (!d) return []
  if (Array.isArray(d)) return d
  return d.rows || d.records || []
}

async function load() {
  loading.value = true;
  try {
    const payload = { page: page.value, perPage: perPage.value, keyword: keyword.value || null };
    if (CFG.stageField) ;
    if (CFG.listExtra) Object.assign(payload, CFG.listExtra);
    const res = await request({ url: CFG.listUrl, method: 'post', data: payload });
    const d = res && res.data;
    rows.value = dataOf(res);
    total.value = (d && (d.total || d.count)) || rows.value.length;
  } catch (e) {
    ElMessage.error('数据加载失败，请重试');
  } finally {
    loading.value = false;
  }
}

async function loadMetrics() {
  try {
    const res = await request({ url: CFG.metricUrl, method: 'post', data: CFG.metricParams || {} });
    const d = (res && res.data) || {};
    const item = Array.isArray(d) ? (d[0] || {}) : d;
    kpis.value = CFG.metricLabels.map(x => ({ label: x.label, value: item[x.key] ?? 0 }));
  } catch (e) {
    kpis.value = CFG.metricLabels.map(x => ({ label: x.label, value: 0 }));
  }
}

function switchStage(v) { stage.value = v; page.value = 1; load(); }
function reset() { keyword.value = ''; stage.value = ''; page.value = 1; load(); }
function refresh() { load(); loadMetrics(); }

function runAction(a, row) {
  if (!a) return
  if (a.kind === 'confirm') {
    ElMessageBox.confirm('确认「' + a.label + '」？操作后立即生效。', '操作确认', { type: 'warning' }).then(async () => {
      const res = await request({ url: '/lowCode/data/' + a.table + '/' + row.id, method: 'put', data: { [a.field]: a.value } });
      if (res && res.code === 200) { ElMessage.success('操作成功'); refresh(); } else ElMessage.error((res && res.msg) || '操作失败');
    }).catch(() => {});
    return
  }
  if (a.kind === 'list') {
    listService.value = a.service;
    listParamKey.value = a.param;
    listParamValue.value = row[a.param === 'archiveId' ? 'id' : a.param];
    listTitle.value = a.title;
    listPage.value = 1;
    listVisible.value = true;
    loadList();
    return
  }
  openForm(a.table || CFG.table, a.mode || 'view', row ? row.id : null, a.label);
}

async function loadList() {
  listLoading.value = true;
  try {
    const payload = { page: listPage.value, perPage: listPerPage.value };
    payload[listParamKey.value] = listParamValue.value;
    const res = await request({ url: '/api/lc/data-service/' + listService.value, method: 'post', data: payload });
    const d = res && res.data;
    listRows.value = dataOf(res);
    listTotal.value = (d && (d.total || d.count)) || listRows.value.length;
  } catch (e) {
    listRows.value = [];
    listTotal.value = 0;
  } finally {
    listLoading.value = false;
  }
}

const listColumns = computed(() => CFG.listColumns || []);

function openForm(table, mode, id, label) {
  formTable.value = table;
  formMode.value = mode;
  formId.value = id || null;
  formTitle.value = label || '表单';
  formKey.value = table + '-' + mode + '-' + (id || 'new') + '-' + Date.now();
  formVisible.value = true;
}
function onFormSuccess() { formVisible.value = false; refresh(); }

onMounted(async () => { await loadMetrics(); await load(); });

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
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
        (openBlock(true), createElementBlock(Fragment, null, renderList(CFG.stages, (s) => {
          return (openBlock(), createElementBlock("button", {
            key: s.value,
            class: normalizeClass(["stage-card", { active: stage.value === s.value }]),
            onClick: $event => (switchStage(s.value))
          }, [
            createElementVNode("span", {
              class: normalizeClass(["dot", s.color])
            }, null, 2),
            createElementVNode("span", _hoisted_9, toDisplayString(s.label), 1)
          ], 10, _hoisted_8))
        }), 128)),
        createElementVNode("div", _hoisted_10, toDisplayString(CFG.tip), 1)
      ]),
      createElementVNode("section", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
            placeholder: CFG.searchPlaceholder,
            clearable: "",
            style: {"width":"250px"},
            onKeyup: withKeys(load, ["enter"])
          }, null, 8, ["modelValue", "placeholder"]),
          createVNode(_component_el_button, {
            type: "primary",
            onClick: load
          }, {
            default: withCtx(() => [...(_cache[8] || (_cache[8] = [
              createTextVNode("查询", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_button, { onClick: reset }, {
            default: withCtx(() => [...(_cache[9] || (_cache[9] = [
              createTextVNode("重置", -1)
            ]))]),
            _: 1
          }),
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "gap" }, null, -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(CFG.topActions, (a) => {
            return (openBlock(), createBlock(_component_el_button, {
              key: a.label,
              type: "primary",
              plain: "",
              onClick: $event => (runAction(a))
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(a.label), 1)
              ]),
              _: 2
            }, 1032, ["onClick"]))
          }), 128))
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: rows.value,
          border: "",
          stripe: "",
          height: "100%",
          class: "tbl",
          onRowClick: _cache[1] || (_cache[1] = row => runAction(CFG.viewAction, row))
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
                        onClick: withModifiers($event => (runAction(CFG.viewAction, scope.row)), ["stop"])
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
              width: "260",
              fixed: "right"
            }, {
              default: withCtx((scope) => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(CFG.rowActions, (a) => {
                  return (openBlock(), createBlock(_component_el_button, {
                    key: a.label,
                    link: "",
                    type: "primary",
                    onClick: withModifiers($event => (runAction(a, scope.row)), ["stop"])
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(a.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"]))
                }), 128))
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
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: listVisible.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((listVisible).value = $event)),
      title: listTitle.value,
      width: "90%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: listRows.value,
          border: "",
          stripe: "",
          "max-height": "560"
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(listColumns.value, (c) => {
              return (openBlock(), createBlock(_component_el_table_column, {
                key: c.prop,
                prop: c.prop,
                label: c.label,
                "min-width": "130",
                "show-overflow-tooltip": ""
              }, null, 8, ["prop", "label"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, listLoading.value]
        ]),
        createElementVNode("div", _hoisted_15, [
          createVNode(_component_el_pagination, {
            "current-page": listPage.value,
            "onUpdate:currentPage": _cache[5] || (_cache[5] = $event => ((listPage).value = $event)),
            "page-size": listPerPage.value,
            "onUpdate:pageSize": _cache[6] || (_cache[6] = $event => ((listPerPage).value = $event)),
            total: listTotal.value,
            layout: "total, prev, pager, next",
            onChange: loadList
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-3a96b121"]]);

export { Page, Page as default };
