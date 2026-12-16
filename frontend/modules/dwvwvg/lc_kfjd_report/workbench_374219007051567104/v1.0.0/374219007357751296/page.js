const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, withDirectives, vShow, createVNode, withCtx, unref, createBlock, createTextVNode, createCommentVNode, Fragment, renderList, withModifiers  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "wb-body" };
const _hoisted_2 = {
  key: 0,
  class: "wb-left-nav"
};
const _hoisted_3 = { class: "wb-nav-group" };
const _hoisted_4 = { class: "wb-nav-caret" };
const _hoisted_5 = { class: "wb-nav-group-body" };
const _hoisted_6 = { class: "wb-left-list-panel" };
const _hoisted_7 = { class: "wb-left-list-head" };
const _hoisted_8 = { class: "wb-left-list-title" };
const _hoisted_9 = { class: "wb-left-cards" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = { class: "wb-left-card-top" };
const _hoisted_12 = ["title"];
const _hoisted_13 = { class: "wb-left-card-mid" };
const _hoisted_14 = { class: "wb-left-card-progress" };
const _hoisted_15 = { class: "wb-left-card-meta" };
const _hoisted_16 = { class: "wb-content" };
const _hoisted_17 = { class: "wb-tab-content" };
const _hoisted_18 = { class: "wb-panel-head" };
const _hoisted_19 = { class: "wb-panel-actions" };
const _hoisted_20 = { key: 0 };
const _hoisted_21 = { key: 0 };
const _hoisted_22 = { key: 0 };
const _hoisted_23 = { key: 0 };
const _hoisted_24 = { key: 0 };
const _hoisted_25 = { key: 0 };
const _hoisted_26 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_27 = { key: 0 };
const _hoisted_28 = { key: 0 };
const _hoisted_29 = { class: "wb-tab-content" };
const _hoisted_30 = { class: "wb-panel-head" };
const _hoisted_31 = { class: "wb-panel-actions" };
const _hoisted_32 = { key: 0 };
const _hoisted_33 = { key: 0 };
const _hoisted_34 = { key: 0 };
const _hoisted_35 = { key: 0 };
const _hoisted_36 = { key: 0 };
const _hoisted_37 = { key: 0 };
const _hoisted_38 = { key: 0 };
const _hoisted_39 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_40 = { class: "wb-tab-content wb-lr-right" };
const _hoisted_41 = { class: "wb-lr-right-head" };
const _hoisted_42 = { key: 1 };
const workbenchName = '开放报批工作台';
const mainModuleName = '开放报批';
const mainTableName = 'lc_kfjd_report';
const mainModelId = '374218861681184768';
const leftTableName = "lc_kfjd_review";
const leftModuleName = "审核意见";
const leftListServiceCode = "api_wb_374219007051567104_list_lc_kfjd_review";
const leftRelateFieldName = "reviews";
const rightTableName = "lc_kfjd_reply";
const rightModuleName = "批复归档";
const rightListServiceCode = "";
const leftPageSize = 8;
const rightPageSize = 10;

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Grid  } = window.ElementPlusIconsVue || {};
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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


const SELECT_TYPES = ['select', 'cascader', 'checkbox', 'radio', 'tree-select', 'transfer', 'checkbox-group', 'select-multiple'];
const props = __props;
const route = useRoute();
useMetadataStore();
ref(sessionStorage.getItem('App-Id'));
const currentId = computed(() => props.id ?? route.query?.id ?? route.query?.mainId ?? route.params?.id);
const lc_kfjd_reply_reply_resultOptions = ref([]);
const lc_kfjd_reply_exec_statusOptions = ref([]);
const lc_kfjd_report_report_statusOptions = ref([]);
const lc_kfjd_review_review_stageOptions = ref([]);
const lc_kfjd_review_review_resultOptions = ref([]);

const getUploadAction = (tName) => '/lowCode/file/upload/' + tName;
const modelPerms = reactive({});
const formModes = reactive({});
const queryNode = computed(() => {
  const q = route.query || {};
  const raw = q.node || q.panel || q.menu || '';
  return Array.isArray(raw) ? String(raw[0] || '') : String(raw || '')
});
const soloMode = computed(() => {
  const q = route.query || {};
  const raw = q.only ?? q.solo ?? q.embed;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === true || v === 1 || v === '1' || v === 'true'
});
const activeNode = ref('main');

const mainRecord = ref({});
const mainForm = ref({});
const mainSaving = ref(false);
const selectedLeftId = ref(null);
const expandedGroups = reactive({});
const subState = reactive({});
const subSelection = reactive({});
const leftRows = ref([]);
const leftLoading = ref(false);
const leftTotal = ref(0);
const leftPage = ref(1);
const rightRows = ref([]);
const rightLoading = ref(false);
const rightTotal = ref(0);
const rightPage = ref(1);
const leftDetailForm = ref({});
ref(false);
const singleDetailForm = ref({});
ref(false);
const formOpen = ref(false);
const formTitle = ref('');
const formMode = ref('add');
const formId = ref(null);
const formTableName = ref('');
const formExtra = ref({});
ref(false);
ref('');

computed(() => {
  const v = cellText("lc_kfjd_report", "title", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_kfjd_reply" || k === "批复归档" || k === "374218862570377216") return { tableName: "lc_kfjd_reply", moduleName: "批复归档", id: "374218862570377216", oneToOne: true, listServiceCode: "", linkMode: "relation", relateFieldName: "reply", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_kfjd_reply") return "cat_374219007055761409"
  if (k === "lc_kfjd_reply") return "cat_374219007055761409"
  if (k === "批复归档") return "cat_374219007055761409"
  if (k === "批复归档") return "cat_374219007055761409"
  return ''
}

function isKnownNode(key) {
  const k = String(key || '');
  if (!k) return false
  if (k === 'main' || k === 'lr_panel' || k === 'single_sub') return true
  return !!subOf(k)
}

function cellText(tableName, columnName, componentType, record) {
  if (!record) return '—'
  const raw = record[columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  if (SELECT_TYPES.includes(componentType)) {
    const label = getLabel(fieldOptions[String(tableName) + '.' + String(columnName)] || [], raw);
    return label == null || label === '' ? formatValue(raw) : label
  }
  return formatValue(raw)
}

function emptyPerm() {
  return { loaded: false, canView: 0, canAdd: 0, canEdit: 0, canDelete: 0, canImport: 0, canExport: 0 }
}

function hasPerm(tableName, key) {
  if (!tableName) return false
  const p = modelPerms[tableName];
  return !!(p && p.loaded && Number(p[key]) === 1)
}

function isFormReadOnly(tableName) {
  if (!tableName) return true
  return (formModes[tableName] || 'view') !== 'edit'
}

function startEditForm(tableName) {
  if (!tableName) return
  if (!hasPerm(tableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  formModes[tableName] = 'edit';
}

async function cancelEditForm(tableName) {
  formModes[tableName] = 'view';
  const sub = subOf(tableName);
  if (sub?.oneToOne) await loadSubForm(tableName);
}

async function cancelEditMainForm() {
  formModes[mainTableName] = 'view';
  await loadMainRecord();
}

async function loadPermForModel(modelId, tableName) {
  if (!modelId || !tableName) return
  if (!modelPerms[tableName]) modelPerms[tableName] = emptyPerm();
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const p = modelPerms[tableName]
      ;['canView', 'canAdd', 'canEdit', 'canDelete', 'canImport', 'canExport'].forEach(k => {
        if (res.data[k] !== undefined && res.data[k] !== null) {
          p[k] = Number(res.data[k]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList != null && res.data.canView == null) {
        p.canView = Number(res.data.canList) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerms[tableName].loaded = true;
  }
}

async function loadAllModelPermissions() {
  await Promise.all([
    loadPermForModel(mainModelId, mainTableName),
    loadPermForModel("374218862570377216", "lc_kfjd_reply"),
    loadPermForModel("374218862142558208", "lc_kfjd_review"),
    loadPermForModel("374218862570377216", "lc_kfjd_reply")
  ]);
}

function parseTextOptions(raw) {
  if (raw == null) return []
  const text = String(raw).trim();
  if (!text || text === '[]') return []
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null || typeof item !== 'object') {
          const s = String(item);
          return { id: s, label: s, name: s }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        const node = { id, label, name: item.name || label };
        if (Array.isArray(item.children) && item.children.length) {
          node.children = parseTextOptions(JSON.stringify(item.children));
        }
        return node
      })
    }
  } catch (e) { /* ignore */ }
  return text.split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label }
  }).filter(o => o.id !== '' || o.label !== '')
}

async function loadAllFieldOptions() {
  fieldOptions["lc_kfjd_reply.reply_result"] = parseTextOptions("同意开放,部分开放,暂不开放");
  fieldOptions["lc_kfjd_reply.exec_status"] = parseTextOptions("待执行,执行中,已执行");
  fieldOptions["lc_kfjd_review.review_stage"] = parseTextOptions("科室审核,馆领导审核,终审");
  fieldOptions["lc_kfjd_review.review_result"] = parseTextOptions("同意,退回修改");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  lc_kfjd_reply_reply_resultOptions.value = [{"id":"同意开放","label":"同意开放","name":"同意开放"},{"id":"部分开放","label":"部分开放","name":"部分开放"},{"id":"暂不开放","label":"暂不开放","name":"暂不开放"}];
  lc_kfjd_reply_exec_statusOptions.value = [{"id":"待执行","label":"待执行","name":"待执行"},{"id":"执行中","label":"执行中","name":"执行中"},{"id":"已执行","label":"已执行","name":"已执行"}];
  lc_kfjd_report_report_statusOptions.value = [{"id":"草稿","label":"草稿","name":"草稿"},{"id":"待审核","label":"待审核","name":"待审核"},{"id":"审核中","label":"审核中","name":"审核中"},{"id":"已通过","label":"已通过","name":"已通过"},{"id":"已退回","label":"已退回","name":"已退回"}];
  lc_kfjd_review_review_stageOptions.value = [{"id":"科室审核","label":"科室审核","name":"科室审核"},{"id":"馆领导审核","label":"馆领导审核","name":"馆领导审核"},{"id":"终审","label":"终审","name":"终审"}];
  lc_kfjd_review_review_resultOptions.value = [{"id":"同意","label":"同意","name":"同意"},{"id":"退回修改","label":"退回修改","name":"退回修改"}];
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_kfjd_report") {

    {
      const v = form["attachment"];
      if (typeof v === 'string' && v) {
        try { form["attachment"] = JSON.parse(v); } catch (e) { form["attachment"] = []; }
      } else if (!v) {
        form["attachment"] = [];
      }
    }
  } else   if (tableName === "lc_kfjd_reply") {

    {
      const v = form["attachment"];
      if (typeof v === 'string' && v) {
        try { form["attachment"] = JSON.parse(v); } catch (e) { form["attachment"] = []; }
      } else if (!v) {
        form["attachment"] = [];
      }
    }
  }
  return form
}

function normalizeSubmitForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_kfjd_report") {
    if (Array.isArray(form["attachment"])) form["attachment"] = JSON.stringify(form["attachment"]);
  } else   if (tableName === "lc_kfjd_reply") {
    if (Array.isArray(form["attachment"])) form["attachment"] = JSON.stringify(form["attachment"]);
  }
  return form
}

function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = JSON.parse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value) === String(val)) return node.name || node.label
      if (Array.isArray(node.children) && node.children.length > 0) {
        for (const child of node.children) {
          if (child != null) stack.push(child);
        }
      }
    }
    return val
  };
  if (Array.isArray(valArr)) return valArr.map(v => getValueLabel(v)).join(', ')
  return getValueLabel(valArr)
}

subState["lc_kfjd_reply"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_kfjd_reply"] = [];

function selectNavNode(key) {
  const next = resolveNodeKey(key);
  activeNode.value = next;
  const gk = groupKeyOf(next);
  if (gk) expandedGroups[gk] = true;
  refreshActivePanel();
}

function resolveNodeKey(raw) {
  if (!raw && raw !== 0) return defaultNodeKey()
  const key = String(raw);
  const sub = subOf(key);
  if (sub) return sub.tableName
  if ((key === leftTableName || key === leftModuleName || key === 'lr_panel')) return 'lr_panel'
  if (key === 'main') return 'main'
  return defaultNodeKey()
}

function defaultNodeKey() {
  return 'main'
}

function applyRouteNode() {
  const raw = queryNode.value;
  if (!raw) {
    activeNode.value = defaultNodeKey();
    refreshActivePanel();
    return
  }
  selectNavNode(raw);
}

function toggleGroup(key) {
  expandedGroups[key] = expandedGroups[key] === false;
}

function formatValue(v) {
  if (v === null || v === undefined || v === '') return '—'
  if (typeof v === 'object') { try { return JSON.stringify(v) } catch (e) { return String(v) } }
  return v
}

function buildRelateQuery(linkMode, fkColumn, relateField, parentId, parentTable) {
  // 无父级或无有效关联条件时，返回不可能命中的条件，禁止查全表
  const empty = { id: -1 };
  if (!parentId) return empty
  if (linkMode === 'fk' && fkColumn) {
    return { [fkColumn]: parentId }
  }
  // relation：走中间表（bind 只写中间表，不能靠父行字段拼 id）
  if (linkMode === 'relation' && relateField && parentTable) {
    return {
      relateMainTable: parentTable,
      relateMainId: parentId,
      relateFieldName: relateField
    }
  }
  return empty
}

/** 专用列表数据服务参数：mainId + 查询条件（不再走默认 /lowCode/data 列表） */
function buildListServiceParams(mainId, query) {
  if (!mainId) return null
  return { mainId, ...cleanQuery(query) }
}

/** 解析数据服务列表结果：AjaxResult.data 内为 TableDataInfo，兼容顶层 rows */
function normalizeServiceListResult(res) {
  if (!res) return { rows: [], total: 0 }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) {
    rows = payload;
  } else if (Array.isArray(payload?.rows)) {
    rows = payload.rows;
  } else if (Array.isArray(res.rows)) {
    rows = res.rows;
  }
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload)
    ? rows.length
    : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}

async function fetchListByService(serviceCode, params, page, pageSize) {
  if (!serviceCode) {
    console.warn('缺少 listServiceCode，跳过默认全表查询');
    return { rows: [], total: 0 }
  }
  if (!params || params.mainId == null || params.mainId === '') {
    return { rows: [], total: 0 }
  }
  const res = await request({
    url: '/api/lc/data-service/' + serviceCode,
    method: 'get',
    params: { ...params, pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return normalizeServiceListResult(res)
}

async function fetchList(tableName, params, page, pageSize) {
  const res = await request({
    url: '/lowCode/data/' + tableName + '/list',
    method: 'get',
    params: { ...(params || {}), pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return { rows: res.rows || [], total: res.total || 0 }
}

async function loadMainRecord() {
  if (!currentId.value) {
    mainRecord.value = {};
    mainForm.value = {};
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + mainTableName + '/' + currentId.value, method: 'get' });
    if (res.code === 200 && res.data) {
      mainRecord.value = res.data;
      mainForm.value = normalizeLoadedForm(mainTableName, res.data);
    }
  } catch (e) { console.error(e); }
}

async function saveMainForm() {
  if (!currentId.value) return
  if (!hasPerm(mainTableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  mainSaving.value = true;
  try {
    const payload = normalizeSubmitForm(mainTableName, { ...mainForm.value, id: currentId.value });
    const res = await request({ url: '/lowCode/data/' + mainTableName, method: 'put', data: payload });
    if (res.code === 200) {
      ElMessage.success('保存成功');
      formModes[mainTableName] = 'view';
      await loadMainRecord();
    }
  } catch (e) { console.error(e); }
  finally { mainSaving.value = false; }
}

function cleanQuery(query) {
  const out = {};
  Object.keys(query || {}).forEach(k => {
    const v = query[k];
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  });
  return out
}

function asSub(tableName) {
  return subOf(tableName)
}

async function loadSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.rows = [];
    state.total = 0;
    return
  }
  state.loading = true;
  try {
    // 子模块列表必须按关联主模块过滤，只走专用数据服务，禁止 /lowCode/data/.../list
    const data = await fetchListByService(sub.listServiceCode, buildListServiceParams(currentId.value, state.query), state.page, state.pageSize);
    state.rows = data.rows;
    state.total = data.total;
  } catch (e) {
    console.error(e);
    state.rows = [];
    state.total = 0;
  } finally { state.loading = false; }
}

async function loadSubForm(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.form = normalizeLoadedForm(sub.tableName, {});
    return
  }
  state.loading = true;
  try {
    if (sub.linkMode === 'relation' && sub.relateFieldName) {
      const relRes = await request({
        url: '/lowCode/data/' + mainTableName + '/' + currentId.value + '/relations/' + sub.relateFieldName,
        method: 'get'
      });
      const relateId = (relRes.code === 200 && Array.isArray(relRes.data) && relRes.data[0])
        ? (relRes.data[0].relateId || relRes.data[0].relate_id)
        : null;
      if (!relateId) {
        state.form = normalizeLoadedForm(sub.tableName, {});
        return
      }
      const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + relateId, method: 'get' });
      state.form = normalizeLoadedForm(sub.tableName, (res.code === 200 && res.data) ? res.data : {});
      return
    }
    const params = buildRelateQuery(sub.linkMode, sub.fkColumnName, sub.relateFieldName, currentId.value, mainTableName);
    const data = await fetchList(sub.tableName, params, 1, 1);
    state.form = normalizeLoadedForm(sub.tableName, data.rows[0] || {});
  } catch (e) {
    console.error(e);
    state.form = normalizeLoadedForm(sub.tableName, {});
  } finally { state.loading = false; }
}

async function loadSubPanel(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!subState[sub.tableName]) {
    subState[sub.tableName] = {
      rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false,
      form: {}, query: {}
    };
    subSelection[sub.tableName] = [];
  }
  formModes[sub.tableName] = 'view';
  if (sub.oneToOne) await loadSubForm(sub.tableName);
  else await loadSubList(sub.tableName);
}

async function saveSubForm(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  const payload = normalizeSubmitForm(sub.tableName, state.form);
  const isNew = !payload.id;
  if (isNew) {
    if (!hasPerm(sub.tableName, 'canAdd') && !hasPerm(sub.tableName, 'canEdit')) {
      ElMessage.warning('没有新增权限');
      return
    }
  } else if (!hasPerm(sub.tableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  state.saving = true;
  try {
    const method = isNew ? 'post' : 'put';
    if (isNew && sub.linkMode === 'fk' && sub.fkColumnName && currentId.value) {
      payload[sub.fkColumnName] = currentId.value;
    }
    const res = await request({ url: '/lowCode/data/' + sub.tableName, method, data: payload });
    if (res.code === 200) {
      const entryId = payload.id || (res.data != null && typeof res.data === 'object' ? res.data.id : res.data);
      // 一对一新增：中间表关联（relation/reverse）需显式 bind，否则刷新后 loadSubForm 查不到
      if (isNew && entryId && currentId.value) {
        if (sub.linkMode === 'relation' && sub.relateFieldName) {
          try {
            await request({
              url: '/lowCode/data/relations/bind',
              method: 'post',
              data: {
                mainTable: mainTableName,
                mainId: currentId.value,
                fieldName: sub.relateFieldName,
                relateTable: sub.tableName,
                relateIds: [entryId]
              }
            });
          } catch (e) {
            console.error('绑定一对一关联失败:', e);
            ElMessage.warning('子模块已保存，但与主模块绑定失败');
          }
        } else if (sub.linkMode === 'reverse' && sub.relateFieldName) {
          try {
            await request({
              url: '/lowCode/data/relations/bind',
              method: 'post',
              data: {
                mainTable: sub.tableName,
                mainId: entryId,
                fieldName: sub.relateFieldName,
                relateTable: mainTableName,
                relateIds: [currentId.value]
              }
            });
          } catch (e) {
            console.error('绑定一对一反向关联失败:', e);
            ElMessage.warning('子模块已保存，但与主模块绑定失败');
          }
        }
      }
      ElMessage.success('保存成功');
      formModes[sub.tableName] = 'view';
      await loadSubForm(sub.tableName);
      await loadMainRecord();
    }
  } catch (e) { console.error(e); }
  finally { state.saving = false; }
}

async function openDetailView(tableName, row) {
  if (!row?.id) return
  const sub = subOf(tableName);
  if (sub) {
    openEditor('sub', row, sub.tableName, 'view');
    return
  }
  {
    openEditor('right', row, null, 'view');
    return
  }
}

async function loadLeftList() {
  const serviceCode = leftListServiceCode ;
  if (!currentId.value) {
    leftRows.value = [];
    leftTotal.value = 0;
    return
  }
  leftLoading.value = true;
  try {
    const data = await fetchListByService(serviceCode, buildListServiceParams(currentId.value, {}), leftPage.value, leftPageSize);
    leftRows.value = data.rows;
    leftTotal.value = data.total;
    // 当前就在左右列表/单子模块面板时，才自动选中第一条；否则保持分类节点选中
    const leftPanelActive = activeNode.value === 'lr_panel' || activeNode.value === 'single_sub';
    if (!selectedLeftId.value && data.rows.length && leftPanelActive) {
      onLeftRowClick(data.rows[0]);
    }
  } catch (e) {
    console.error(e);
    leftRows.value = [];
    leftTotal.value = 0;
  } finally { leftLoading.value = false; }
}

async function loadRightList() {
  if (!selectedLeftId.value) {
    rightRows.value = [];
    rightTotal.value = 0;
    return
  }
  rightLoading.value = true;
  try {
    const data = await fetchListByService(
      rightListServiceCode,
      buildListServiceParams(selectedLeftId.value, {}),
      rightPage.value,
      rightPageSize
    );
    rightRows.value = data.rows;
    rightTotal.value = data.total;
  } catch (e) {
    console.error(e);
    rightRows.value = [];
    rightTotal.value = 0;
  } finally { rightLoading.value = false; }
}

async function loadSingleDetail() {
  if (!selectedLeftId.value || true) {
    singleDetailForm.value = {};
    return
  }
}

function onLeftRowClick(row) {
  selectedLeftId.value = row?.id;
  formModes[leftTableName] = 'view';
  {
    selectNavNode('lr_panel');
    rightPage.value = 1;
    loadRightList();
  }
}

function leftCardTagClass(v) {
  const s = v == null ? '' : String(v);
  if (/高|urgent|high/i.test(s)) return 'tag-high'
  if (/中|important|medium/i.test(s)) return 'tag-mid'
  if (/低|normal|low/i.test(s)) return 'tag-low'
  return 'tag-default'
}

function leftCardProgress(v) {
  const s = v == null ? '' : String(v);
  if (!s) return ''
  if (/%$/.test(s)) return s
  if (/^\d+(\.\d+)?$/.test(s)) return s + '%'
  return s
}

async function removeLeftRow(row) {
  const id = row?.id;
  if (!id) return
  const tableName = leftTableName ;
  await removeRow(tableName, id, async () => {
    if (String(selectedLeftId.value) === String(id)) {
      selectedLeftId.value = null;
      rightRows.value = [];
      leftDetailForm.value = {};
      singleDetailForm.value = {};
    }
    await loadLeftList();
  });
}

function openEditor(mode, row, tableNameArg, pageMode) {
  let tableName = '';
  let title = '编辑';
  const extra = { _panelMode: mode };
  const sub = mode === 'sub' ? subOf(tableNameArg) : null;
  if (mode === 'sub' && sub) {
    tableName = sub.tableName;
    title = (row ? '修改' : '新增') + (sub.moduleName || '');
    extra._subTableName = sub.tableName;
    if (!row && currentId.value) {
      if (sub.linkMode === 'fk' && sub.fkColumnName) {
        extra._fkColumn = sub.fkColumnName;
        extra._fkValue = currentId.value;
      } else if (sub.linkMode === 'relation' && sub.relateFieldName) {
        extra._relateMainTable = mainTableName;
        extra._relateMainId = currentId.value;
        extra._relateFieldName = sub.relateFieldName;
      } else if (sub.linkMode === 'reverse' && sub.relateFieldName) {
        extra._reverseFieldName = sub.relateFieldName;
        extra._reverseRelateTable = mainTableName;
        extra._reverseRelateId = currentId.value;
      }
    }
  } else if (mode === 'left') {
    tableName = leftTableName;
    title = (row ? '修改' : '新增') + (leftModuleName);
    if (!row && currentId.value) {
      {
        extra._relateMainTable = mainTableName;
        extra._relateMainId = currentId.value;
        extra._relateFieldName = leftRelateFieldName;
      }
    }
  } else if (mode === 'right') {
    tableName = rightTableName;
    title = (row ? '修改' : '新增') + (rightModuleName);
    if (!row && selectedLeftId.value) ;
  }
  if (!tableName) {
    ElMessage.warning('未配置目标模块');
    return
  }
  if ((mode === 'sub' || mode === 'left') && !currentId.value) {
    ElMessage.warning('请先选择主数据');
    return
  }
  if (mode === 'right' && !selectedLeftId.value) {
    ElMessage.warning('请先选择左侧数据');
    return
  }
  const resolvedMode = pageMode || (row?.id ? 'edit' : 'add');
  if (resolvedMode === 'view') {
    if (!hasPerm(tableName, 'canView')) {
      ElMessage.warning('没有查看权限');
      return
    }
    title = '查看' + (title.replace(/^(修改|新增)/, '') || '');
  } else if (resolvedMode === 'edit') {
    if (!hasPerm(tableName, 'canEdit')) {
      ElMessage.warning('没有修改权限');
      return
    }
  } else if (!hasPerm(tableName, 'canAdd')) {
    ElMessage.warning('没有新增权限');
    return
  }
  formTableName.value = tableName;
  formMode.value = resolvedMode;
  formId.value = row?.id || null;
  formTitle.value = title;
  formExtra.value = extra;
  formOpen.value = true;
}

function getFormPath() {
  if (!formTableName.value) return ''
  const path = '/dynamic/' + formTableName.value + '/form';
  const aid = sessionStorage.getItem('App-Id');
  return aid ? ('/app/' + aid + path) : path
}

function handleFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}

async function reloadAfterForm(extra) {
  const ctx = extra || formExtra.value || {};
  if (ctx._panelMode === 'sub' && ctx._subTableName) {
    const sub = subOf(ctx._subTableName);
    if (sub) await loadSubPanel(sub.tableName);
  } else if (ctx._panelMode === 'left') {
    await loadLeftList();
  } else if (ctx._panelMode === 'right') {
    await loadRightList();
  }
}

async function handleFormSuccess(entryId) {
  const extra = formExtra.value || {};
  const tableName = formTableName.value;
  const wasAdd = formMode.value === 'add';
  formOpen.value = false;
  if (wasAdd && entryId) {
    // relation：写入父模块关联（子→孙 时父=子模块；主→子 时父=主模块）
    if (extra._relateMainTable && extra._relateMainId && extra._relateFieldName) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: extra._relateMainTable,
            mainId: extra._relateMainId,
            fieldName: extra._relateFieldName,
            relateTable: tableName,
            relateIds: [entryId]
          }
        });
      } catch (e) {
        console.error('绑定关联失败:', e);
      }
    }
    // 反向：相关字段在子表，中间表 main=新建子记录，relate=当前父记录
    if (extra._reverseFieldName && extra._reverseRelateTable && extra._reverseRelateId) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: tableName,
            mainId: entryId,
            fieldName: extra._reverseFieldName,
            relateTable: extra._reverseRelateTable,
            relateIds: [extra._reverseRelateId]
          }
        });
      } catch (e) {
        console.error('绑定反向关联失败:', e);
      }
    }
    // fk：回写子/孙表外键列
    if (extra._fkColumn && extra._fkValue) {
      try {
        await request({
          url: '/lowCode/data/' + tableName + '/' + entryId,
          method: 'put',
          data: { id: entryId, [extra._fkColumn]: extra._fkValue }
        });
      } catch (e) {
        console.error('回写外键失败:', e);
      }
    }
  }
  // 绑到主表时刷新主记录；绑到左侧子表时刷新右侧孙列表（走中间表查询）
  if (extra._relateMainTable && String(extra._relateMainTable) === String(mainTableName)) {
    await loadMainRecord();
  }
  await reloadAfterForm(extra);
}

async function handleFormDialogClose() {
  await reloadAfterForm(formExtra.value);
}

async function removeRow(tableName, id, reloadFn) {
  if (!tableName || !id) return
  if (!hasPerm(tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  try {
    await ElMessageBox.confirm('确认删除该记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + tableName + '/' + id, method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      if (typeof reloadFn === 'function') await reloadFn();
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function refreshActivePanel() {
  const key = String(activeNode.value || '');
  if (!key || key === 'main') return
  if (key === 'lr_panel') {
    loadLeftList();
    if (selectedLeftId.value) {
      loadRightList();
    }
    return
  }
  if (key === 'single_sub') {
    loadLeftList();
    if (selectedLeftId.value) loadSingleDetail();
    return
  }
  const sub = subOf(key);
  if (sub) loadSubPanel(sub.tableName);
}

watch(currentId, async () => {
  selectedLeftId.value = null;
  await loadMainRecord();
  await loadLeftList();
  refreshActivePanel();
});

watch(queryNode, () => {
  applyRouteNode();
});

onMounted(async () => {
  expandedGroups["cat_374219007055761409"] = true;
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  await loadLeftList();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_file_upload = resolveComponent("file-upload");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_skeleton = resolveComponent("el-skeleton");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["wb-detail", { 'wb-solo': soloMode.value }])
  }, [
    createElementVNode("div", _hoisted_1, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_2, [
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'main' }]),
              onClick: _cache[0] || (_cache[0] = $event => (selectNavNode('main')))
            }, [
              createElementVNode("span", null, toDisplayString(mainModuleName))
            ], 2),
            createElementVNode("div", _hoisted_3, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_374219007055761409'] !== false }]),
                onClick: _cache[1] || (_cache[1] = $event => (toggleGroup('cat_374219007055761409')))
              }, [
                _cache[35] || (_cache[35] = createElementVNode("span", null, "批复", -1)),
                createElementVNode("span", _hoisted_4, toDisplayString(expandedGroups['cat_374219007055761409'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_5, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_kfjd_reply' }]),
                  onClick: _cache[2] || (_cache[2] = $event => (selectNavNode('lc_kfjd_reply')))
                }, [...(_cache[36] || (_cache[36] = [
                  createElementVNode("span", null, "批复归档", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_374219007055761409'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_6, [
              createElementVNode("div", _hoisted_7, [
                createElementVNode("div", _hoisted_8, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Grid))
                    ]),
                    _: 1
                  }),
                  _cache[37] || (_cache[37] = createElementVNode("span", null, "审核意见", -1))
                ]),
                (modelPerms['lc_kfjd_review']?.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      size: "small",
                      onClick: _cache[3] || (_cache[3] = $event => (openEditor('left', null)))
                    }, {
                      default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                        createTextVNode(" 添加审核意见 ", -1)
                      ]))]),
                      _: 1
                    }))
                  : createCommentVNode("", true)
              ]),
              withDirectives((openBlock(), createElementBlock("div", _hoisted_9, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(leftRows.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row?.id,
                    class: normalizeClass(["wb-left-card", { active: String(selectedLeftId.value) === String(row?.id) }]),
                    onClick: $event => (onLeftRowClick(row))
                  }, [
                    createElementVNode("div", {
                      class: "wb-left-card-ops",
                      onClick: _cache[4] || (_cache[4] = withModifiers(() => {}, ["stop"]))
                    }, [
                      (modelPerms['lc_kfjd_review']?.canEdit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            link: "",
                            type: "primary",
                            onClick: $event => (openEditor('left', row, null, 'edit'))
                          }, {
                            default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                              createTextVNode("编辑", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      (modelPerms['lc_kfjd_review']?.canDelete === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            link: "",
                            type: "danger",
                            onClick: $event => (removeLeftRow(row))
                          }, {
                            default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                              createTextVNode("删除", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_11, [
                      createElementVNode("div", {
                        class: "wb-left-card-title",
                        title: (row && row['title'] != null ? row['title'] : '')
                      }, toDisplayString((row && row['title'] != null ? row['title'] : '') || '-'), 9, _hoisted_12)
                    ]),
                    createElementVNode("div", _hoisted_13, [
                      createElementVNode("span", {
                        class: normalizeClass(["wb-left-card-tag", leftCardTagClass((row && row['review_stage'] != null ? row['review_stage'] : ''))])
                      }, toDisplayString((row && row['review_stage'] != null ? row['review_stage'] : '')), 3),
                      createElementVNode("span", _hoisted_14, toDisplayString(leftCardProgress((row && row['review_result'] != null ? row['review_result'] : ''))), 1)
                    ]),
                    createElementVNode("div", _hoisted_15, toDisplayString((row && row['review_time'] != null ? row['review_time'] : '')), 1)
                  ], 10, _hoisted_10))
                }), 128)),
                (!leftLoading.value && !(leftRows.value || []).length)
                  ? (openBlock(), createBlock(_component_el_empty, {
                      key: 0,
                      "image-size": 48,
                      description: "暂无数据"
                    }))
                  : createCommentVNode("", true)
              ])), [
                [_directive_loading, leftLoading.value]
              ]),
              (leftTotal.value > 0)
                ? (openBlock(), createBlock(_component_el_pagination, {
                    key: 0,
                    class: "wb-pager",
                    small: "",
                    layout: "prev, pager, next",
                    total: leftTotal.value,
                    "current-page": leftPage.value,
                    "onUpdate:currentPage": _cache[5] || (_cache[5] = $event => ((leftPage).value = $event)),
                    "page-size": leftPageSize,
                    onCurrentChange: loadLeftList
                  }, null, 8, ["total", "current-page"]))
                : createCommentVNode("", true)
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_16, [
        withDirectives(createElementVNode("div", _hoisted_17, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_18, [
                  createElementVNode("span", null, toDisplayString(mainModuleName)),
                  createElementVNode("div", _hoisted_19, [
                    (modelPerms[mainTableName]?.canEdit === 1 && isFormReadOnly(mainTableName))
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          size: "small",
                          onClick: _cache[6] || (_cache[6] = $event => (startEditForm(mainTableName)))
                        }, {
                          default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (!isFormReadOnly(mainTableName))
                      ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: cancelEditMainForm
                          }, {
                            default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                              createTextVNode("取消", -1)
                            ]))]),
                            _: 1
                          }),
                          (modelPerms[mainTableName]?.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                type: "primary",
                                size: "small",
                                loading: mainSaving.value,
                                onClick: saveMainForm
                              }, {
                                default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                                  createTextVNode("保存", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading"]))
                            : createCommentVNode("", true)
                        ], 64))
                      : createCommentVNode("", true)
                  ])
                ]),
                createVNode(_component_el_form, {
                  model: mainForm.value,
                  "label-width": "160px",
                  class: "lc-table-form",
                  disabled: isFormReadOnly(mainTableName)
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, null, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报批名称",
                              prop: "title"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_kfjd_report'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_20, toDisplayString(mainForm.value.title), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: mainForm.value.title,
                                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((mainForm.value.title) = $event)),
                                      placeholder: "请输入报批名称"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报批批次",
                              prop: "report_batch"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_kfjd_report'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_21, toDisplayString(mainForm.value.report_batch), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: mainForm.value.report_batch,
                                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((mainForm.value.report_batch) = $event)),
                                      placeholder: "请输入报批批次"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报批年度",
                              prop: "report_year"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_kfjd_report'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_22, toDisplayString(mainForm.value.report_year), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: mainForm.value.report_year,
                                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((mainForm.value.report_year) = $event)),
                                      placeholder: "请输入报批年度"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报批卷数",
                              prop: "report_count"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_kfjd_report'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_23, toDisplayString(mainForm.value.report_count), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: mainForm.value.report_count,
                                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((mainForm.value.report_count) = $event)),
                                      placeholder: "请输入报批卷数"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "开放卷数",
                              prop: "open_count"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_kfjd_report'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_24, toDisplayString(mainForm.value.open_count), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: mainForm.value.open_count,
                                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((mainForm.value.open_count) = $event)),
                                      placeholder: "请输入开放卷数"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "控制使用卷数",
                              prop: "control_count"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_kfjd_report'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_25, toDisplayString(mainForm.value.control_count), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: mainForm.value.control_count,
                                      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((mainForm.value.control_count) = $event)),
                                      placeholder: "请输入控制使用卷数"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报批说明",
                              prop: "summary"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_kfjd_report'))
                                  ? (openBlock(), createElementBlock("div", _hoisted_26, toDisplayString(mainForm.value.summary), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      type: "textarea",
                                      modelValue: mainForm.value.summary,
                                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((mainForm.value.summary) = $event)),
                                      rows: 3,
                                      placeholder: "请输入报批说明"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报批状态",
                              prop: "report_status"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_kfjd_report'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_27, toDisplayString(getLabel(lc_kfjd_report_report_statusOptions.value, mainForm.value.report_status)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: mainForm.value.report_status,
                                      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((mainForm.value.report_status) = $event)),
                                      placeholder: "请选择报批状态",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(lc_kfjd_report_report_statusOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报批人",
                              prop: "submit_user"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: mainForm.value.submit_user,
                                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((mainForm.value.submit_user) = $event)),
                                  "table-name": "lc_kfjd_report",
                                  "column-name": "submit_user",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择报批人",
                                  disabled: isFormReadOnly('lc_kfjd_report')
                                }, null, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报批时间",
                              prop: "submit_time"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_kfjd_report'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_28, toDisplayString(mainForm.value.submit_time), 1))
                                  : (openBlock(), createBlock(_component_el_date_picker, {
                                      key: 1,
                                      modelValue: mainForm.value.submit_time,
                                      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((mainForm.value.submit_time) = $event)),
                                      type: "datetime",
                                      "value-format": "YYYY-MM-DD HH:mm:ss",
                                      placeholder: "选择日期时间",
                                      style: {"width":"100%"}
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "报批材料",
                              prop: "attachment"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_file_upload, {
                                  modelValue: mainForm.value.attachment,
                                  "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((mainForm.value.attachment) = $event)),
                                  action: getUploadAction('lc_kfjd_report'),
                                  disabled: isFormReadOnly('lc_kfjd_report')
                                }, null, 8, ["modelValue", "action", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "审核意见",
                              prop: "reviews"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: mainForm.value.reviews,
                                  "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((mainForm.value.reviews) = $event)),
                                  "table-name": "lc_kfjd_report",
                                  "column-name": "reviews",
                                  "dialog-type": "insert",
                                  "show-type": "table",
                                  placeholder: "请选择审核意见",
                                  disabled: isFormReadOnly('lc_kfjd_report')
                                }, null, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "批复",
                              prop: "reply"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: mainForm.value.reply,
                                  "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((mainForm.value.reply) = $event)),
                                  "table-name": "lc_kfjd_report",
                                  "column-name": "reply",
                                  "dialog-type": "insert",
                                  "show-type": "table",
                                  placeholder: "请选择批复",
                                  disabled: isFormReadOnly('lc_kfjd_report')
                                }, null, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model", "disabled"])
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'main']
        ]),
        withDirectives(createElementVNode("div", _hoisted_29, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_30, [
                  _cache[47] || (_cache[47] = createElementVNode("span", null, "批复归档", -1)),
                  createElementVNode("div", _hoisted_31, [
                    (modelPerms['lc_kfjd_reply']?.canEdit === 1 && isFormReadOnly('lc_kfjd_reply'))
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          size: "small",
                          onClick: _cache[20] || (_cache[20] = $event => (startEditForm('lc_kfjd_reply')))
                        }, {
                          default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (!isFormReadOnly('lc_kfjd_reply'))
                      ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[21] || (_cache[21] = $event => (cancelEditForm('lc_kfjd_reply')))
                          }, {
                            default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                              createTextVNode("取消", -1)
                            ]))]),
                            _: 1
                          }),
                          (modelPerms['lc_kfjd_reply']?.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                type: "primary",
                                size: "small",
                                loading: subState['lc_kfjd_reply']?.saving,
                                onClick: _cache[22] || (_cache[22] = $event => (saveSubForm('lc_kfjd_reply')))
                              }, {
                                default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                                  createTextVNode("保存", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading"]))
                            : createCommentVNode("", true)
                        ], 64))
                      : createCommentVNode("", true)
                  ])
                ]),
                (subState['lc_kfjd_reply']?.loading)
                  ? (openBlock(), createBlock(_component_el_skeleton, {
                      key: 0,
                      rows: 4,
                      animated: ""
                    }))
                  : (openBlock(), createBlock(_component_el_form, {
                      key: 1,
                      model: subState['lc_kfjd_reply'].form,
                      "label-width": "160px",
                      class: "lc-table-form",
                      disabled: isFormReadOnly('lc_kfjd_reply')
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_row, null, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "批复名称",
                                  prop: "title"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_kfjd_reply'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_32, toDisplayString(subState['lc_kfjd_reply'].form.title), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_kfjd_reply'].form.title,
                                          "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((subState['lc_kfjd_reply'].form.title) = $event)),
                                          placeholder: "请输入批复名称"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "批复文号",
                                  prop: "reply_no"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_kfjd_reply'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(subState['lc_kfjd_reply'].form.reply_no), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_kfjd_reply'].form.reply_no,
                                          "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((subState['lc_kfjd_reply'].form.reply_no) = $event)),
                                          placeholder: "请输入批复文号"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "报批批次",
                                  prop: "report_batch"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_kfjd_reply'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_34, toDisplayString(subState['lc_kfjd_reply'].form.report_batch), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_kfjd_reply'].form.report_batch,
                                          "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((subState['lc_kfjd_reply'].form.report_batch) = $event)),
                                          placeholder: "请输入报批批次"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "批复日期",
                                  prop: "reply_date"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_kfjd_reply'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_35, toDisplayString(subState['lc_kfjd_reply'].form.reply_date), 1))
                                      : (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 1,
                                          modelValue: subState['lc_kfjd_reply'].form.reply_date,
                                          "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((subState['lc_kfjd_reply'].form.reply_date) = $event)),
                                          type: "date",
                                          "value-format": "YYYY-MM-DD",
                                          placeholder: "选择日期",
                                          style: {"width":"100%"}
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "批复结论",
                                  prop: "reply_result"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_kfjd_reply'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_36, toDisplayString(getLabel(lc_kfjd_reply_reply_resultOptions.value, subState['lc_kfjd_reply'].form.reply_result)), 1))
                                      : (openBlock(), createBlock(_component_el_select, {
                                          key: 1,
                                          modelValue: subState['lc_kfjd_reply'].form.reply_result,
                                          "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((subState['lc_kfjd_reply'].form.reply_result) = $event)),
                                          placeholder: "请选择批复结论",
                                          style: {"width":"100%"}
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(lc_kfjd_reply_reply_resultOptions.value, (item) => {
                                              return (openBlock(), createBlock(_component_el_option, {
                                                key: item.id,
                                                label: item.label,
                                                value: item.id
                                              }, null, 8, ["label", "value"]))
                                            }), 128))
                                          ]),
                                          _: 1
                                        }, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "执行情况",
                                  prop: "exec_status"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_kfjd_reply'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_37, toDisplayString(getLabel(lc_kfjd_reply_exec_statusOptions.value, subState['lc_kfjd_reply'].form.exec_status)), 1))
                                      : (openBlock(), createBlock(_component_el_select, {
                                          key: 1,
                                          modelValue: subState['lc_kfjd_reply'].form.exec_status,
                                          "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((subState['lc_kfjd_reply'].form.exec_status) = $event)),
                                          placeholder: "请选择执行情况",
                                          style: {"width":"100%"}
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(lc_kfjd_reply_exec_statusOptions.value, (item) => {
                                              return (openBlock(), createBlock(_component_el_option, {
                                                key: item.id,
                                                label: item.label,
                                                value: item.id
                                              }, null, 8, ["label", "value"]))
                                            }), 128))
                                          ]),
                                          _: 1
                                        }, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "执行时间",
                                  prop: "exec_time"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_kfjd_reply'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_38, toDisplayString(subState['lc_kfjd_reply'].form.exec_time), 1))
                                      : (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 1,
                                          modelValue: subState['lc_kfjd_reply'].form.exec_time,
                                          "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((subState['lc_kfjd_reply'].form.exec_time) = $event)),
                                          type: "date",
                                          "value-format": "YYYY-MM-DD",
                                          placeholder: "选择日期",
                                          style: {"width":"100%"}
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "批复说明",
                                  prop: "summary"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_kfjd_reply'))
                                      ? (openBlock(), createElementBlock("div", _hoisted_39, toDisplayString(subState['lc_kfjd_reply'].form.summary), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          type: "textarea",
                                          modelValue: subState['lc_kfjd_reply'].form.summary,
                                          "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((subState['lc_kfjd_reply'].form.summary) = $event)),
                                          rows: 3,
                                          placeholder: "请输入批复说明"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "批复文件",
                                  prop: "attachment"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_file_upload, {
                                      modelValue: subState['lc_kfjd_reply'].form.attachment,
                                      "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((subState['lc_kfjd_reply'].form.attachment) = $event)),
                                      action: getUploadAction('lc_kfjd_reply'),
                                      disabled: isFormReadOnly('lc_kfjd_reply')
                                    }, null, 8, ["modelValue", "action", "disabled"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["model", "disabled"]))
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_kfjd_reply']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true),
        withDirectives(createElementVNode("div", _hoisted_40, [
          createElementVNode("div", _hoisted_41, [
            _cache[49] || (_cache[49] = createElementVNode("span", null, "批复归档", -1)),
            (selectedLeftId.value && modelPerms['lc_kfjd_reply']?.canAdd === 1)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  type: "primary",
                  size: "small",
                  onClick: _cache[32] || (_cache[32] = $event => (openEditor('right', null)))
                }, {
                  default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                    createTextVNode("添加", -1)
                  ]))]),
                  _: 1
                }))
              : createCommentVNode("", true)
          ]),
          (selectedLeftId.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: rightRows.value,
                  style: {"width":"100%"},
                  border: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      label: "批复名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_kfjd_reply']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_kfjd_reply', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_kfjd_reply", "title", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_42, toDisplayString(cellText("lc_kfjd_reply", "title", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "批复文号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_kfjd_reply", "reply_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "报批批次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_kfjd_reply", "report_batch", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "批复日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_kfjd_reply", "reply_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "批复结论",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_kfjd_reply", "reply_result", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "执行情况",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_kfjd_reply", "exec_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_kfjd_reply']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_kfjd_reply']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_kfjd_reply']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_kfjd_reply', row.id, loadRightList))
                            }, {
                              default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, rightLoading.value]
                ]),
                (rightTotal.value > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: rightTotal.value,
                      "current-page": rightPage.value,
                      "onUpdate:currentPage": _cache[33] || (_cache[33] = $event => ((rightPage).value = $event)),
                      "page-size": rightPageSize,
                      onCurrentChange: loadRightList
                    }, null, 8, ["total", "current-page"]))
                  : createCommentVNode("", true)
              ], 64))
            : createCommentVNode("", true),
          (!selectedLeftId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: "请在左侧选择一条数据",
                "image-size": 72
              }))
            : createCommentVNode("", true)
        ], 512), [
          [vShow, activeNode.value === 'lr_panel']
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[34] || (_cache[34] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "form-dialog",
      "show-close": false,
      onClose: handleFormDialogClose
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getFormPath(),
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: handleFormSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-626297f2"]]);

export { Page, Page as default };
