const { ref, reactive, onMounted, computed, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, withModifiers, createTextVNode, createCommentVNode, toDisplayString, normalizeClass, normalizeStyle, unref  } = window.__HC_VUE__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mobile-list-container" };
const _hoisted_2 = { class: "ml-topbar" };
const _hoisted_3 = { class: "custom-title" };
const _hoisted_4 = { class: "custom-label" };
const _hoisted_5 = { class: "custom-label" };
const _hoisted_6 = { class: "custom-label" };
const _hoisted_7 = { class: "ml-drawer-head" };
const _hoisted_8 = { class: "ml-cat-list" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "ml-cat-empty"
};
const _hoisted_11 = { class: "ml-drawer-head" };
const _hoisted_12 = { class: "ml-adv-body" };
const _hoisted_13 = { class: "ml-adv-field" };
const _hoisted_14 = { class: "ml-adv-field" };
const _hoisted_15 = { class: "ml-adv-field" };
const _hoisted_16 = { class: "ml-adv-actions" };
const tableName = 'lc_kfjd_opinion';
const modelId = '374218843003949056';
// 默认无权，权限加载完成后再显示按钮

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
const DynamicRenderer = window.DynamicRenderer || (window.__HC_VUE__ ? window.__HC_VUE__.resolveComponent("DynamicRenderer") : "DynamicRenderer");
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


const metadataStore = useMetadataStore();
const dataList = ref([]);
const loading = ref(false);
const finished = ref(false);
const refreshing = ref(false);
const queryParams = reactive({
  title: '',
  level: '',
  archive_no: '',
  conclusion: '',
  appraise_time: '',
  pageNum: 1,
  pageSize: 20
});

// 通用工具：把树形选项展平（分类抽屉 / 选择器共用）
const flattenOptions = (list, depth) => {
  const out = [];
  (list || []).forEach(n => {
    out.push({ id: n.id, label: n.name || n.label || n.id, _depth: depth || 0 });
    if (n.children && n.children.length) out.push(...flattenOptions(n.children, (depth || 0) + 1));
  });
  return out;
};
const todayArr = () => {
  const d = new Date();
  return [String(d.getFullYear()), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')];
};

const levelOptions = ref([]);
const conclusionOptions = ref([]);
const category_idOptions = ref([]);

const showDetail = ref(false);
const currentId = ref(null);
const formMode = ref('view');

const modelPerm = reactive({
  loaded: false,
  canList: 0,
  canView: 0,
  canAdd: 0,
  canEdit: 0,
  canDelete: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      Object.keys(modelPerm).forEach((key) => {
        if (key === 'loaded') return;
        if (res.data[key] !== undefined && res.data[key] !== null) {
          modelPerm[key] = Number(res.data[key]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList == null) {
        modelPerm.canList = Number(res.data.canView) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};

const confirmVisible = ref(false);
const confirmMsg = ref('');
const confirmAction = ref(null);

onMounted(async () => {
  const appId = sessionStorage.getItem('App-Id');
  levelOptions.value = [{"id":"初审","label":"初审","name":"初审"},{"id":"复审","label":"复审","name":"复审"},{"id":"终审","label":"终审","name":"终审"}];
  metadataStore.getCategoryTree(tableName + '_conclusion', appId).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group'].includes('select')) {
      conclusionOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      conclusionOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree(tableName + '_category_id', appId).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group'].includes('cascader')) {
      category_idOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      category_idOptions.value = data || [];
    }
  });
  await loadModelPermission();
  onRefresh();
});

/** 收集请求参数：空值不下发，范围字段拼为 begin,end */
const buildQueryParams = () => {
  const params = { pageNum: queryParams.pageNum, pageSize: queryParams.pageSize };
  if (queryParams.title !== '' && queryParams.title != null) params.title = queryParams.title;
  if (queryParams.level !== '' && queryParams.level != null) params.level = queryParams.level;
  if (queryParams.archive_no !== '' && queryParams.archive_no != null) params.archive_no = queryParams.archive_no;
  if (queryParams.conclusion !== '' && queryParams.conclusion != null) params.conclusion = queryParams.conclusion;
  if (queryParams.appraise_time !== '' && queryParams.appraise_time != null) params.appraise_time = queryParams.appraise_time;
  return params;
};

const onLoad = async () => {
  loading.value = true;
  if (queryParams.pageNum === 1) {
    dataList.value = [];
    refreshing.value = false;
  }
  try {
    const res = await request({ url: `/lowCode/data/${tableName}/list`, method: 'get', params: buildQueryParams() });
    if (res.code === 200) {
      dataList.value.push(...res.rows);
      if (dataList.value.length >= (res.total || 0)) finished.value = true;
      queryParams.pageNum++;
    }
  } finally {
    loading.value = false;
  }
};

const onSearch = () => {
  onRefresh();
};

const onRefresh = () => {
  // 已有请求在加载中（如首次 van-list 自动加载）时跳过，避免并发重复请求
  if (loading.value) {
    refreshing.value = false;
    return;
  }
  queryParams.pageNum = 1;
  finished.value = false;
  loading.value = true;
  onLoad();
};

const catDrawerVisible = ref(false);
const flatTreeOptions = computed(() => flattenOptions(levelOptions.value));
const selectCat = (id) => {
  queryParams.level = id;
  catDrawerVisible.value = false;
  onRefresh();
};

const advDrawerVisible = ref(false);
const showConclusionPicker = ref(false);
const pickerColumnsConclusion = computed(() => flattenOptions(conclusionOptions.value).map(o => ({ text: o.label, value: o.id })));
const showAppraiseTimeDate = ref(false);
const dateValAppraiseTime = ref(todayArr());
const applyAdvanced = () => {
  advDrawerVisible.value = false;
  onRefresh();
};
const resetAdvanced = () => {
  queryParams.archive_no = '';
  queryParams.conclusion = '';
  queryParams.appraise_time = '';
};


const handleAdd = () => {
  if (!modelPerm.loaded || modelPerm.canAdd !== 1) {
    vant.showToast('没有新增权限');
    return;
  }
  currentId.value = null;
  formMode.value = 'add';
  showDetail.value = true;
};

const handleView = (item) => {
  if (!modelPerm.loaded || modelPerm.canView !== 1) {
    vant.showToast('没有查看详情权限');
    return;
  }
  currentId.value = item.id;
  formMode.value = 'view';
  showDetail.value = true;
};

/** 详情弹窗内切换表单模式（如详情页点「编辑」） */
const handleSwitchMode = (mode) => {
  formMode.value = mode;
};

const handleUpdate = (item) => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    vant.showToast('没有修改权限');
    return;
  }
  currentId.value = item.id;
  formMode.value = 'edit';
  showDetail.value = true;
};

const handleDelete = (item) => {
  if (!modelPerm.loaded || modelPerm.canDelete !== 1) {
    vant.showToast('没有删除权限');
    return;
  }
  confirmMsg.value = '确定要删除该数据吗？';
  confirmAction.value = async () => {
    const res = await request({ url: `/lowCode/data/${tableName}/${item.id}`, method: 'delete' });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('删除成功');
      onRefresh();
    }
  };
  confirmVisible.value = true;
};



const onConfirmAction = () => {
  if (confirmAction.value) confirmAction.value();
};

const handleSuccess = () => {
  showDetail.value = false;
  onRefresh();
};

const getFormPath = () => {
  const path = `/dynamic/${tableName}/form`;
  const appId = sessionStorage.getItem('App-Id');
  const base = appId ? `/app/${appId}` : '';
  return `${base}/mobile${path}`;
};

const getLabel = (options, value) => {
  if (!options || !Array.isArray(options) || value === undefined || value === null) return value;
  const findItem = (list, val) => {
    for (const item of list) {
      if (String(item.id) === String(val)) return item;
      if (item.children && item.children.length > 0) {
        const found = findItem(item.children, val);
        if (found) return found;
      }
    }
    return null;
  };
  const item = findItem(options, value);
  return item ? item.name : value;
};

return (_ctx, _cache) => {
  const _component_van_search = resolveComponent("van-search");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_list = resolveComponent("van-list");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_date_picker = resolveComponent("van-date-picker");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createVNode(_component_van_search, {
        modelValue: queryParams.title,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((queryParams.title) = $event)),
        placeholder: "请输入意见标题",
        onSearch: onSearch
      }, null, 8, ["modelValue"]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[1] || (_cache[1] = $event => (catDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "apps-o" }),
        _cache[24] || (_cache[24] = createElementVNode("span", null, "分类", -1))
      ]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[2] || (_cache[2] = $event => (advDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "filter-o" }),
        _cache[25] || (_cache[25] = createElementVNode("span", null, "筛选", -1))
      ])
    ]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh
    }, {
      default: withCtx(() => [
        createVNode(_component_van_list, {
          loading: loading.value,
          "onUpdate:loading": _cache[4] || (_cache[4] = $event => ((loading).value = $event)),
          finished: finished.value,
          "finished-text": "没有更多了",
          onLoad: onLoad
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(dataList.value, (item) => {
              return (openBlock(), createBlock(_component_van_cell, {
                key: item.id,
                class: "list-item",
                onClick: $event => (handleView(item))
              }, {
                title: withCtx(() => [
                  createElementVNode("span", _hoisted_3, toDisplayString(item.title || '业务单据'), 1)
                ]),
                label: withCtx(() => [
                  createElementVNode("div", _hoisted_4, "案卷档号: " + toDisplayString(item.archive_no || '无'), 1),
                  createElementVNode("div", _hoisted_5, "鉴定层级: " + toDisplayString(getLabel(levelOptions.value, item.level) || '无'), 1),
                  createElementVNode("div", _hoisted_6, "鉴定结论: " + toDisplayString(getLabel(conclusionOptions.value, item.conclusion) || '无'), 1)
                ]),
                value: withCtx(() => [
                  createElementVNode("div", {
                    class: "item-ops",
                    onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
                  }, [
                    (modelPerm.canEdit === 1)
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 0,
                          size: "mini",
                          type: "primary",
                          plain: "",
                          onClick: $event => (handleUpdate(item))
                        }, {
                          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true),
                    (modelPerm.canDelete === 1)
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 1,
                          size: "mini",
                          type: "danger",
                          plain: "",
                          onClick: $event => (handleDelete(item))
                        }, {
                          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true)
                  ])
                ]),
                _: 2
              }, 1032, ["onClick"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["loading", "finished"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    (modelPerm.canAdd === 1)
      ? (openBlock(), createBlock(_component_van_button, {
          key: 0,
          icon: "plus",
          type: "primary",
          round: "",
          class: "add-btn",
          onClick: handleAdd
        }))
      : createCommentVNode("", true),
    createVNode(_component_van_popup, {
      show: catDrawerVisible.value,
      "onUpdate:show": _cache[8] || (_cache[8] = $event => ((catDrawerVisible).value = $event)),
      position: "left",
      style: { width: '78%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_7, [
          _cache[28] || (_cache[28] = createElementVNode("span", null, "分类筛选", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[6] || (_cache[6] = $event => (catDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("div", {
            class: normalizeClass(["ml-cat-item", { active: queryParams.level === '' }]),
            onClick: _cache[7] || (_cache[7] = $event => (selectCat('')))
          }, "全部", 2),
          (openBlock(true), createElementBlock(Fragment, null, renderList(flatTreeOptions.value, (cat) => {
            return (openBlock(), createElementBlock("div", {
              key: cat.id,
              class: normalizeClass(["ml-cat-item", { active: String(queryParams.level) === String(cat.id) }]),
              style: normalizeStyle({ paddingLeft: (14 + cat._depth * 16) + 'px' }),
              onClick: $event => (selectCat(cat.id))
            }, toDisplayString(cat.label), 15, _hoisted_9))
          }), 128)),
          (!flatTreeOptions.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_10, "暂无分类数据"))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: advDrawerVisible.value,
      "onUpdate:show": _cache[20] || (_cache[20] = $event => ((advDrawerVisible).value = $event)),
      position: "right",
      style: { width: '86%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_11, [
          _cache[29] || (_cache[29] = createElementVNode("span", null, "高级查询", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[9] || (_cache[9] = $event => (advDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_12, [
          createElementVNode("div", _hoisted_13, [
            _cache[30] || (_cache[30] = createElementVNode("div", { class: "ml-adv-label" }, "案卷档号", -1)),
            createVNode(_component_van_field, {
              modelValue: queryParams.archive_no,
              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((queryParams.archive_no) = $event)),
              placeholder: "请输入案卷档号"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_14, [
            _cache[31] || (_cache[31] = createElementVNode("div", { class: "ml-adv-label" }, "鉴定结论", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(conclusionOptions.value, queryParams.conclusion),
              readonly: "",
              "is-link": "",
              placeholder: "请选择鉴定结论",
              onClick: _cache[11] || (_cache[11] = $event => (showConclusionPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showConclusionPicker.value,
            "onUpdate:show": _cache[14] || (_cache[14] = $event => ((showConclusionPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsConclusion.value,
                title: '选择鉴定结论',
                onConfirm: _cache[12] || (_cache[12] = (val) => { queryParams.conclusion = val.selectedValues[0]; showConclusionPicker.value = false; }),
                onCancel: _cache[13] || (_cache[13] = $event => (showConclusionPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_15, [
            _cache[32] || (_cache[32] = createElementVNode("div", { class: "ml-adv-label" }, "鉴定时间", -1)),
            createVNode(_component_van_field, {
              "model-value": queryParams.appraise_time,
              readonly: "",
              "is-link": "",
              placeholder: "请选择鉴定时间",
              onClick: _cache[15] || (_cache[15] = $event => (showAppraiseTimeDate.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showAppraiseTimeDate.value,
            "onUpdate:show": _cache[19] || (_cache[19] = $event => ((showAppraiseTimeDate).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_date_picker, {
                modelValue: dateValAppraiseTime.value,
                "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((dateValAppraiseTime).value = $event)),
                title: '选择鉴定时间',
                onConfirm: _cache[17] || (_cache[17] = (val) => { queryParams.appraise_time = val.selectedValues.join('-'); showAppraiseTimeDate.value = false; }),
                onCancel: _cache[18] || (_cache[18] = $event => (showAppraiseTimeDate.value = false))
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_16, [
            createVNode(_component_van_button, {
              block: "",
              plain: "",
              onClick: resetAdvanced
            }, {
              default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              block: "",
              type: "primary",
              onClick: applyAdvanced
            }, {
              default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            })
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: showDetail.value,
      "onUpdate:show": _cache[22] || (_cache[22] = $event => ((showDetail).value = $event)),
      position: "right",
      style: { width: '100%', height: '100%' }
    }, {
      default: withCtx(() => [
        (showDetail.value)
          ? (openBlock(), createBlock(unref(DynamicRenderer), {
              key: 0,
              path: getFormPath(),
              id: currentId.value,
              mode: formMode.value,
              onSuccess: handleSuccess,
              onCancel: _cache[21] || (_cache[21] = $event => (showDetail.value = false)),
              onSwitchMode: handleSwitchMode
            }, null, 8, ["path", "id", "mode"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: confirmVisible.value,
      "onUpdate:show": _cache[23] || (_cache[23] = $event => ((confirmVisible).value = $event)),
      title: "提示",
      message: confirmMsg.value,
      "show-cancel-button": "",
      onConfirm: onConfirmAction
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a80bc248"]]);

export { Page, Page as default };
