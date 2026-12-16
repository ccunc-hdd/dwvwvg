const { ref, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withKeys, withCtx, Fragment, renderList, createBlock, createTextVNode, withDirectives, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "portal-page" };
const _hoisted_2 = { class: "portal-head" };
const _hoisted_3 = { class: "ph-title" };
const _hoisted_4 = { class: "ph-sub" };
const _hoisted_5 = { class: "portal-body" };
const _hoisted_6 = { class: "main" };
const _hoisted_7 = { class: "toolbar" };
const _hoisted_8 = { class: "cards" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = { class: "card-title" };
const _hoisted_11 = { class: "card-no" };
const _hoisted_12 = { class: "card-meta" };
const _hoisted_13 = { class: "card-foot" };
const _hoisted_14 = { class: "tag" };
const _hoisted_15 = { class: "date" };
const _hoisted_16 = { class: "pager" };
const _hoisted_17 = { class: "notice" };
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "notice-name" };
const _hoisted_20 = { class: "notice-time" };
const _hoisted_21 = { class: "detail" };
const _hoisted_22 = { class: "detail-row" };
const _hoisted_23 = { class: "detail-row" };
const _hoisted_24 = { class: "detail-row" };
const _hoisted_25 = { class: "detail-row" };
const _hoisted_26 = { class: "detail-row" };
const _hoisted_27 = { class: "detail-row" };
const _hoisted_28 = { class: "detail-row" };
const _hoisted_29 = { class: "n-title" };
const _hoisted_30 = { class: "n-meta" };
const _hoisted_31 = ["innerHTML"];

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

const CFG = {"table": "lc_kfjd_catalog", "stageField": null, "stages": [{"label": "全部年度", "value": "", "color": "blue"}], "metricCode": null, "metricParams": null, "metricLabels": [], "listCode": null, "titleKey": null, "statusKey": null, "columns": [{"prop": "title", "label": "目录题名"}, {"prop": "archive_no", "label": "档号"}, {"prop": "catalog_year", "label": "年度"}, {"prop": "fonds_name", "label": "所属全宗"}, {"prop": "open_date", "label": "开放时间"}, {"prop": "access_mode", "label": "查阅方式"}], "searchPlaceholder": null, "topActions": null, "rowActions": null, "viewAction": null, "listColumns": [], "charts": null, "listUrl": "/api/lc/data-service/kfjd_visitor_catalog_list", "metricUrl": "/api/lc/data-service/kfjd_visitor_catalog_year", "statUrl": "", "leftUrl": "", "railTitle": "办理阶段", "tip": "按状态分流处理，办完就地刷新。", "listExtra": null};
const SERVICE_URLS = {"kfjd_visitor_notice_list": "/api/lc/data-service/kfjd_visitor_notice_list", "kfjd_visitor_catalog_year": "/api/lc/data-service/kfjd_visitor_catalog_year"};
const rows = ref([]); const total = ref(0); const page = ref(1); const perPage = ref(9);
const keyword = ref(''); const year = ref(''); const loading = ref(false);
const years = ref([]); const notices = ref([]);
const detailVisible = ref(false); const noticeVisible = ref(false);
const current = ref({}); const currentNotice = ref({});
function dataOf(res) { const d = res && res.data; if (!d) return []; return Array.isArray(d) ? d : (d.rows || d.records || []) }
async function load() {
  loading.value = true;
  try {
    const res = await request({ url: CFG.listUrl, method: 'post', data: { page: page.value, perPage: perPage.value, keyword: keyword.value || null, year: year.value || null, fonds: null } });
    const d = res && res.data;
    rows.value = dataOf(res); total.value = (d && d.total) || rows.value.length;
  } catch (e) { rows.value = []; } finally { loading.value = false; }
}
function reset() { keyword.value = ''; year.value = ''; page.value = 1; load(); }
function openDetail(row) { current.value = row; detailVisible.value = true; }
function openNotice(n) { currentNotice.value = n; noticeVisible.value = true; }
onMounted(async () => {
  const [y, n] = await Promise.all([
    request({ url: SERVICE_URLS['kfjd_visitor_catalog_year'], method: 'post', data: {} }).catch(() => null),
    request({ url: SERVICE_URLS['kfjd_visitor_notice_list'], method: 'post', data: { page: 1, perPage: 8 } }).catch(() => null)
  ]);
  years.value = dataOf(y); notices.value = dataOf(n);
  await load();
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, toDisplayString(CFG.name), 1),
      createElementVNode("div", _hoisted_4, toDisplayString(CFG.subtitle), 1)
    ]),
    createElementVNode("div", _hoisted_5, [
      createElementVNode("section", _hoisted_6, [
        createElementVNode("div", _hoisted_7, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
            placeholder: CFG.searchPlaceholder,
            clearable: "",
            style: {"width":"300px"},
            onKeyup: withKeys(load, ["enter"])
          }, null, 8, ["modelValue", "placeholder"]),
          createVNode(_component_el_select, {
            modelValue: year.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((year).value = $event)),
            placeholder: "全部年度",
            clearable: "",
            style: {"width":"150px"}
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(years.value, (y) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: y.year_num,
                  label: y.year_num + ' 年（' + y.catalog_count + '）',
                  value: y.year_num
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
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
          })
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_8, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
            return (openBlock(), createElementBlock("div", {
              key: row.id,
              class: "card",
              onClick: $event => (openDetail(row))
            }, [
              createElementVNode("div", _hoisted_10, toDisplayString(row.title), 1),
              createElementVNode("div", _hoisted_11, toDisplayString(row.archive_no), 1),
              createElementVNode("div", _hoisted_12, [
                createElementVNode("span", null, toDisplayString(row.catalog_year) + " 年", 1),
                createElementVNode("span", null, toDisplayString(row.fonds_name), 1)
              ]),
              createElementVNode("div", _hoisted_13, [
                createElementVNode("span", _hoisted_14, toDisplayString(row.access_mode), 1),
                createElementVNode("span", _hoisted_15, toDisplayString(row.open_date), 1)
              ])
            ], 8, _hoisted_9))
          }), 128)),
          (!rows.value.length && !loading.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "暂无符合条件的开放目录"
              }))
            : createCommentVNode("", true)
        ])), [
          [_directive_loading, loading.value]
        ]),
        createElementVNode("div", _hoisted_16, [
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((page).value = $event)),
            "page-size": perPage.value,
            "onUpdate:pageSize": _cache[3] || (_cache[3] = $event => ((perPage).value = $event)),
            total: total.value,
            "page-sizes": [9, 18, 36],
            layout: "total, sizes, prev, pager, next",
            onChange: load
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("aside", _hoisted_17, [
        _cache[10] || (_cache[10] = createElementVNode("div", { class: "notice-title" }, "开放公告", -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(notices.value, (n) => {
          return (openBlock(), createElementBlock("div", {
            key: n.id,
            class: "notice-item",
            onClick: $event => (openNotice(n))
          }, [
            createElementVNode("div", _hoisted_19, toDisplayString(n.title), 1),
            createElementVNode("div", _hoisted_20, toDisplayString(n.publish_time), 1)
          ], 8, _hoisted_18))
        }), 128)),
        (!notices.value.length)
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "暂无公告",
              "image-size": 60
            }))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: detailVisible.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((detailVisible).value = $event)),
      title: "开放目录详情",
      width: "90%",
      top: "5vh",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[4] || (_cache[4] = $event => (detailVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[18] || (_cache[18] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_21, [
          createElementVNode("div", _hoisted_22, [
            _cache[11] || (_cache[11] = createElementVNode("span", null, "目录题名", -1)),
            createElementVNode("b", null, toDisplayString(current.value.title), 1)
          ]),
          createElementVNode("div", _hoisted_23, [
            _cache[12] || (_cache[12] = createElementVNode("span", null, "档号", -1)),
            createElementVNode("b", null, toDisplayString(current.value.archive_no), 1)
          ]),
          createElementVNode("div", _hoisted_24, [
            _cache[13] || (_cache[13] = createElementVNode("span", null, "年度", -1)),
            createElementVNode("b", null, toDisplayString(current.value.catalog_year), 1)
          ]),
          createElementVNode("div", _hoisted_25, [
            _cache[14] || (_cache[14] = createElementVNode("span", null, "所属全宗", -1)),
            createElementVNode("b", null, toDisplayString(current.value.fonds_name), 1)
          ]),
          createElementVNode("div", _hoisted_26, [
            _cache[15] || (_cache[15] = createElementVNode("span", null, "开放时间", -1)),
            createElementVNode("b", null, toDisplayString(current.value.open_date), 1)
          ]),
          createElementVNode("div", _hoisted_27, [
            _cache[16] || (_cache[16] = createElementVNode("span", null, "查阅方式", -1)),
            createElementVNode("b", null, toDisplayString(current.value.access_mode), 1)
          ]),
          createElementVNode("div", _hoisted_28, [
            _cache[17] || (_cache[17] = createElementVNode("span", null, "目录说明", -1)),
            createElementVNode("b", null, toDisplayString(current.value.summary || '—'), 1)
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: noticeVisible.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((noticeVisible).value = $event)),
      title: "公告详情",
      width: "90%",
      top: "5vh",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[6] || (_cache[6] = $event => (noticeVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[19] || (_cache[19] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("h3", _hoisted_29, toDisplayString(currentNotice.value.title), 1),
        createElementVNode("div", _hoisted_30, toDisplayString(currentNotice.value.notice_type_name) + " · " + toDisplayString(currentNotice.value.publish_org) + " · " + toDisplayString(currentNotice.value.publish_time), 1),
        createElementVNode("div", {
          class: "n-body",
          innerHTML: currentNotice.value.summary || ''
        }, null, 8, _hoisted_31)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-468d9450"]]);

export { Page, Page as default };
