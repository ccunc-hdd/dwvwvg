const { ref, computed, reactive, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, Fragment, renderList, unref, normalizeStyle, createVNode, toDisplayString, withCtx, createBlock, createCommentVNode, withModifiers, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "rwp-portal" };
const _hoisted_2 = { class: "portal-left" };
const _hoisted_3 = { class: "quick-panel" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "quick-label" };
const _hoisted_6 = { class: "msg-list" };
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "msg-subject" };
const _hoisted_9 = { class: "msg-meta" };
const _hoisted_10 = { class: "msg-meta-item" };
const _hoisted_11 = { class: "msg-meta-item" };
const _hoisted_12 = { class: "msg-summary" };
const _hoisted_13 = { class: "notice-list" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "notice-title" };
const _hoisted_16 = { class: "notice-meta" };
const _hoisted_17 = { class: "notice-meta-item" };
const _hoisted_18 = { class: "notice-meta-item" };
const _hoisted_19 = { class: "portal-right" };
const _hoisted_20 = { class: "indicator-row" };
const _hoisted_21 = { class: "indicator-value" };
const _hoisted_22 = { class: "indicator-name" };
const _hoisted_23 = {
  key: 1,
  class: "rwp-display image-text-list"
};
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "image-text-card-inner" };
const _hoisted_26 = { class: "image-text-thumb" };
const _hoisted_27 = { class: "image-text-main" };
const _hoisted_28 = { class: "image-text-title-row" };
const _hoisted_29 = { class: "image-text-title" };
const _hoisted_30 = { class: "image-text-summary" };
const _hoisted_31 = {
  key: 2,
  class: "rwp-display text-only-list"
};
const _hoisted_32 = ["onClick"];
const _hoisted_33 = { class: "display-text" };
const _hoisted_34 = { class: "display-title" };
const _hoisted_35 = { class: "display-content" };
const _hoisted_36 = {
  key: 3,
  class: "rwp-display gallery-list"
};
const _hoisted_37 = ["onClick"];
const _hoisted_38 = { class: "gallery-cover" };
const _hoisted_39 = {
  key: 2,
  class: "img-count-badge"
};
const _hoisted_40 = { class: "gallery-body" };
const _hoisted_41 = { class: "display-title" };
const _hoisted_42 = { class: "display-content" };
const _hoisted_43 = {
  key: 4,
  class: "rwp-display card-grid"
};
const _hoisted_44 = ["onClick"];
const _hoisted_45 = {
  key: 0,
  class: "card-image-area"
};
const _hoisted_46 = ["src"];
const _hoisted_47 = {
  key: 1,
  class: "card-media-ph"
};
const _hoisted_48 = {
  key: 1,
  class: "card-media-ph"
};
const _hoisted_49 = { class: "card-body" };
const _hoisted_50 = { class: "display-title" };
const _hoisted_51 = { class: "display-content" };
const _hoisted_52 = {
  key: 5,
  class: "rwp-display collapse-list"
};
const _hoisted_53 = ["onClick"];
const _hoisted_54 = {
  key: 0,
  class: "collapse-thumb"
};
const _hoisted_55 = ["src"];
const _hoisted_56 = {
  key: 2,
  class: "collapse-thumb-ph"
};
const _hoisted_57 = { class: "collapse-title-text" };
const _hoisted_58 = { class: "display-title" };
const _hoisted_59 = { class: "display-content one-line" };
const _hoisted_60 = { class: "collapse-body" };
const _hoisted_61 = { class: "collapse-field-label" };
const _hoisted_62 = {
  key: 6,
  class: "rwp-display timeline-list"
};
const _hoisted_63 = ["onClick"];
const _hoisted_64 = {
  key: 0,
  class: "timeline-thumb"
};
const _hoisted_65 = {
  key: 1,
  class: "timeline-thumb-ph"
};
const _hoisted_66 = { class: "display-text" };
const _hoisted_67 = { class: "display-title" };
const _hoisted_68 = { class: "display-content" };
const _hoisted_69 = {
  key: 7,
  class: "rwp-display calendar-view"
};
const _hoisted_70 = {
  key: 8,
  class: "rwp-display gantt-view"
};
const _hoisted_71 = {
  key: 9,
  class: "card-list"
};
const _hoisted_72 = ["onClick"];
const _hoisted_73 = { class: "card-title" };
const _hoisted_74 = { class: "card-label" };
const _hoisted_75 = { class: "chart-grid" };
const _hoisted_76 = { class: "chart-title" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const echarts = window.__HC_ECHART__ || window.echarts;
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


const router = useRouter();
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const portalConfig = {"quickMenus":[{"id":"374218943390420992","label":"开放利用服务","path":"/lowcode_cat_374218874800967680","icon":"tree-table"},{"id":"374218943419781120","label":"开放目录管理","path":"/dynamic/lc_kfjd_catalog/list","icon":"form"},{"id":"374218944485134336","label":"查档申请管理","path":"/dynamic/lc_kfjd_apply/list","icon":"form"},{"id":"374218945495961600","label":"到馆预约管理","path":"/dynamic/lc_kfjd_booking/list","icon":"form"},{"id":"374218946485817344","label":"利用登记管理","path":"/dynamic/lc_kfjd_usage/list","icon":"form"},{"id":"374218947446312960","label":"开放公告管理","path":"/dynamic/lc_kfjd_notice/list","icon":"form"}],"quickCount":6,"mainModels":[{"id":"374218875518193664","moduleName":"查档申请","tableName":"lc_kfjd_apply","serviceCode":"api_rwp_374220350604578816_list_lc_kfjd_apply","listFields":[{"columnName":"title","columnComment":"申请标题","componentType":"input","optionType":null,"options":null},{"columnName":"apply_no","columnComment":"申请编号","componentType":"input","optionType":null,"options":null},{"columnName":"apply_user","columnComment":"申请人","componentType":"input","optionType":null,"options":null},{"columnName":"phone","columnComment":"联系电话","componentType":"input","optionType":null,"options":null},{"columnName":"category_id","columnComment":"申请方式","componentType":"select","optionType":"remote","options":null},{"columnName":"need_scope","columnComment":"所需档案范围","componentType":"input","optionType":null,"options":null},{"columnName":"apply_status","columnComment":"申请状态","componentType":"select","optionType":"text","options":"待受理,已受理,已答复,已办结,已退回"},{"columnName":"apply_time","columnComment":"申请时间","componentType":"datetime","optionType":null,"options":null},{"columnName":"accept_user","columnComment":"受理人","componentType":"relate-user","optionType":null,"options":null}],"formPath":"/dynamic/lc_kfjd_apply/form","listDisplayType":"table","displayImageField":null,"displayTimeField":null,"displayEndTimeField":null},{"id":"374218875971178496","moduleName":"到馆预约","tableName":"lc_kfjd_booking","serviceCode":"api_rwp_374220350604578816_list_lc_kfjd_booking","listFields":[{"columnName":"title","columnComment":"预约标题","componentType":"input","optionType":null,"options":null},{"columnName":"booking_no","columnComment":"预约编号","componentType":"input","optionType":null,"options":null},{"columnName":"book_user","columnComment":"预约人","componentType":"input","optionType":null,"options":null},{"columnName":"phone","columnComment":"联系电话","componentType":"input","optionType":null,"options":null},{"columnName":"book_date","columnComment":"预约日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"book_slot","columnComment":"预约时段","componentType":"select","optionType":"text","options":"上午,下午"},{"columnName":"people_count","columnComment":"到馆人数","componentType":"input-number","optionType":null,"options":null},{"columnName":"booking_status","columnComment":"预约状态","componentType":"select","optionType":"text","options":"待确认,已确认,已接待,已取消"}],"formPath":"/dynamic/lc_kfjd_booking/form","listDisplayType":"table","displayImageField":null,"displayTimeField":null,"displayEndTimeField":null},{"id":"374218876407386112","moduleName":"利用登记","tableName":"lc_kfjd_usage","serviceCode":"api_rwp_374220350604578816_list_lc_kfjd_usage","listFields":[{"columnName":"title","columnComment":"利用标题","componentType":"input","optionType":null,"options":null},{"columnName":"use_user","columnComment":"利用人","componentType":"input","optionType":null,"options":null},{"columnName":"use_date","columnComment":"利用日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"use_archive","columnComment":"利用档案","componentType":"input","optionType":null,"options":null},{"columnName":"category_id","columnComment":"利用目的","componentType":"select","optionType":"remote","options":null},{"columnName":"use_mode","columnComment":"利用方式","componentType":"select","optionType":"text","options":"查阅,复制,摘录,出具证明"},{"columnName":"use_count","columnComment":"卷件数量","componentType":"input-number","optionType":null,"options":null},{"columnName":"register_user","columnComment":"登记人","componentType":"relate-user","optionType":null,"options":null}],"formPath":"/dynamic/lc_kfjd_usage/form","listDisplayType":"table","displayImageField":null,"displayTimeField":null,"displayEndTimeField":null}],"stats":[{"id":"374220350608773120","name":"待受理申请","remark":"待受理申请","modelId":"374218875518193664","modelName":"查档申请","tableName":"lc_kfjd_apply","statType":"number","columnName":"id","orderNum":1,"indicatorCode":"api_rwp_374220350604578816_ind_0","chartCode":"api_rwp_374220350604578816_chart_0","chartType":"bar","componentType":"input-number","optionType":null,"options":null},{"id":"374220350612967424","name":"申请方式分布","remark":"申请方式分布","modelId":"374218875518193664","modelName":"查档申请","tableName":"lc_kfjd_apply","statType":"category","columnName":"category_id","orderNum":2,"indicatorCode":"api_rwp_374220350604578816_ind_1","chartCode":"api_rwp_374220350604578816_chart_1","chartType":"line","componentType":"select","optionType":"remote","options":null}]};
const SELECT_TYPES = ["select","cascader","checkbox","radio","tree-select","transfer","checkbox-group","dept","select-multiple"];
const quickMenus = portalConfig.quickMenus || [];
const mainModels = portalConfig.mainModels || [];
const statsConfig = portalConfig.stats || [];
const QUICK_PALETTE = [
  { bg: '#e0f2fe', iconBg: '#0ea5e9', iconColor: '#fff' },
  { bg: '#dcfce7', iconBg: '#22c55e', iconColor: '#fff' },
  { bg: '#fef3c7', iconBg: '#f59e0b', iconColor: '#fff' },
  { bg: '#fce7f3', iconBg: '#ec4899', iconColor: '#fff' },
  { bg: '#ede9fe', iconBg: '#8b5cf6', iconColor: '#fff' },
  { bg: '#cffafe', iconBg: '#06b6d4', iconColor: '#fff' },
  { bg: '#ffedd5', iconBg: '#f97316', iconColor: '#fff' },
  { bg: '#e0e7ff', iconBg: '#6366f1', iconColor: '#fff' },
  { bg: '#f1f5f9', iconBg: '#64748b', iconColor: '#fff' }
];
const INDICATOR_GRADIENTS = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
];
function quickItemStyle(idx) {
  const p = QUICK_PALETTE[idx % QUICK_PALETTE.length];
  return { background: p.bg }
}
function quickIconStyle(idx) {
  const p = QUICK_PALETTE[idx % QUICK_PALETTE.length];
  return { background: p.iconBg, color: p.iconColor }
}
function indicatorCardStyle(idx) {
  return { background: INDICATOR_GRADIENTS[idx % INDICATOR_GRADIENTS.length] }
}
const quickCount = Number(portalConfig.quickCount);
const quickCols = computed(() => {
  if (quickCount === 9) return 3
  if (quickCount === 8 || quickCount === 6) return 4
  if (quickCount === 4 || quickCount === 3) return quickCount
  return Math.min(3, Math.max(1, quickCount || 3))
});
const leftTab = ref('message');
const rightTab = ref(mainModels.length ? ('m_' + mainModels[0].id) : 'stats');
const messageList = ref([]);
const noticeList = ref([]);
const indicatorCards = ref([]);
const moduleData = reactive({});
const moduleTotal = reactive({});
const modulePage = reactive({});
const fieldOptions = reactive({});
const formOpen = ref(false);
const formTitle = ref('');
const formPath = ref('');
const formMode = ref('view');
const formId = ref(undefined);
const chartMeta = (statsConfig || []).slice(0, 10).map((s, idx) => ({
  code: s.chartCode,
  title: s.name || ('统计' + (idx + 1)),
  type: s.chartType || (['bar','line','pie'][idx % 3]),
  statType: s.statType,
  tableName: s.tableName,
  columnName: s.columnName,
  componentType: s.componentType,
  optionType: s.optionType,
  options: s.options
}));
const chartRefs = [];
const chartInstances = [];
let statsLoaded = false;

function go(path) {
  if (!path) return
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('//')) {
    window.open(path, '_blank');
    return
  }
  let target = path;
  const aid = sessionStorage.getItem('App-Id');
  if (aid && target.startsWith('/') && !target.startsWith('/app/')) {
    target = '/app/' + aid + target;
  }
  router.push(target);
}
function setChartRef(el, idx) {
  if (el) chartRefs[idx] = el;
}
function isSelectField(f) {
  return SELECT_TYPES.includes(f?.componentType)
}
function optionsKey(tableName, columnName) {
  return String(tableName || '') + '.' + String(columnName || '')
}
function parseTextOptions(text) {
  if (text == null) return []
  const raw = String(text).trim();
  if (!raw || raw === '[]') return []
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null) return null
        if (typeof item !== 'object') {
          const id = String(item);
          return { id, label: id, name: id }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        const node = { id, label, name: item.name || label };
        if (Array.isArray(item.children) && item.children.length) {
          node.children = parseTextOptions(JSON.stringify(item.children));
        }
        return node
      }).filter(Boolean)
    }
  } catch (e) { /* ignore */ }
  return String(raw).split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label }
  }).filter(o => o.id !== '' || o.label !== '')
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
function formatFieldValue(row, field, tableName) {
  if (!row || !field?.columnName) return '—'
  const raw = row[field.columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  const nameVal = row[field.columnName + 'Name'];
  if (nameVal !== null && nameVal !== undefined && nameVal !== '') return nameVal
  if (!isSelectField(field)) return raw
  const label = getLabel(fieldOptions[optionsKey(tableName, field.columnName)] || [], raw);
  return label === null || label === undefined || label === '' ? String(raw) : label
}

const DISPLAY_MODES = ['table','image-text','text-only','gallery','card','collapse','timeline','calendar','gantt'];
const EXPLICIT_IMAGE_MODES = ['card', 'collapse'];
const GRADIENTS = [
  'linear-gradient(135deg, #1a3a6c, #2d5fa8)', 'linear-gradient(135deg, #0f766e, #14b8a6)',
  'linear-gradient(135deg, #9a3412, #ea580c)', 'linear-gradient(135deg, #6b21a8, #9333ea)',
  'linear-gradient(135deg, #166534, #22c55e)', 'linear-gradient(135deg, #831843, #ec4899)',
  'linear-gradient(135deg, #1e3a5f, #0ea5e9)', 'linear-gradient(135deg, #713f12, #f59e0b)'
];
const THUMB_ICONS = [
  'fa-solid fa-newspaper', 'fa-solid fa-file-lines', 'fa-solid fa-scroll', 'fa-solid fa-book-open',
  'fa-solid fa-bullhorn', 'fa-solid fa-landmark', 'fa-solid fa-star', 'fa-solid fa-folder-open'
];
const ganttRefs = reactive({});
const ganttInited = reactive({});
let ganttClickMod = null;
let ganttClickRows = [];
let ganttClickBound = false;

function displayTypeOf(mod) {
  const t = String(mod?.listDisplayType || 'table').trim();
  return DISPLAY_MODES.includes(t) ? t : 'table'
}
function imageFieldOf(mod) {
  if (mod?.displayImageField) return mod.displayImageField
  const type = displayTypeOf(mod);
  if (EXPLICIT_IMAGE_MODES.includes(type)) return ''
  const fields = mod?.listFields || [];
  const img = fields.find(f => f.componentType === 'image-upload' || f.componentType === 'video');
  return img?.columnName || ''
}
function isVideoField(mod) {
  return String(mod?.displayImageComponentType || '') === 'video'
}
function hashIdx(str) {
  let h = 0;
  const s = String(str == null ? '' : str);
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % GRADIENTS.length
}
function thumbGradient(row, mod) {
  return GRADIENTS[hashIdx(getTitle(row, mod) || row?.id)]
}
function thumbIcon(row, mod) {
  return THUMB_ICONS[hashIdx(getTitle(row, mod) || row?.id) % THUMB_ICONS.length]
}
function getTitle(row, mod) {
  const fields = mod?.listFields || [];
  if (fields.length) return formatFieldValue(row, fields[0], mod.tableName)
  return row?.title || row?.name || row?.id || '—'
}
function getContent(row, mod) {
  const fields = (mod?.listFields || []).slice(1);
  if (!fields.length) return ''
  const parts = [];
  for (const f of fields.slice(0, 5)) {
    const v = formatFieldValue(row, f, mod.tableName);
    if (v != null && v !== '' && v !== '—') {
      parts.push((f.columnComment || f.columnName) + '：' + v);
    }
  }
  return parts.join('；') || '暂无描述'
}
function parseMediaUrls(val) {
  if (val == null || val === '') return []
  function getUrl(v) {
    if (typeof v === 'string') {
      const s = v.trim();
      if (/^\d+$/.test(s)) return '/lowCode/file/preview?id=' + s
      return s
    }
    if (typeof v === 'number') return '/lowCode/file/preview?id=' + v
    if (typeof v === 'object') {
      const fileId = v.id || v.value;
      if (fileId) return '/lowCode/file/preview?id=' + fileId
      return v.url || v.src || ''
    }
    return ''
  }
  if (Array.isArray(val)) return val.map(getUrl).filter(Boolean)
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed.map(getUrl).filter(Boolean)
      if (typeof parsed === 'object') {
        const url = getUrl(parsed);
        return url ? [url] : []
      }
      return [val]
    } catch (e) {
      return val.split(',').map(s => s.trim()).filter(Boolean).map(getUrl)
    }
  }
  return []
}
function getImages(row, mod) {
  const col = imageFieldOf(mod);
  if (!col || !row) return []
  return parseMediaUrls(row[col])
}
function getDate(row, mod) {
  const col = mod?.displayTimeField;
  if (!col || !row) return ''
  const v = row[col];
  return v == null ? '' : String(v)
}
function calendarOptionsFor(mod) {
  const rows = moduleData[mod.id] || [];
  const dateCol = mod.displayTimeField || '';
  const events = rows.map(row => ({
    id: row.id,
    title: getTitle(row, mod) || '(无标题)',
    start: dateCol && row[dateCol] ? String(row[dateCol]).substring(0, 10) : undefined,
    allDay: true,
    backgroundColor: '#409eff',
    borderColor: '#409eff',
    textColor: '#fff',
    extendedProps: { modId: mod.id, row }
  })).filter(e => e.start);
  return {
    plugins: [
      window?.FullCalendarPlugins?.dayGridPlugin,
      window?.FullCalendarPlugins?.timeGridPlugin,
      window?.FullCalendarPlugins?.interactionPlugin
    ].filter(Boolean),
    initialView: 'dayGridMonth',
    locale: 'zh-cn',
    headerToolbar: { left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek' },
    height: 420,
    events,
    eventClick: (info) => {
      const row = info.event.extendedProps?.row;
      if (row) openForm(mod, row);
    }
  }
}
function setGanttRef(modId, el) {
  if (el) ganttRefs[modId] = el;
}
function renderGantt(mod) {
  const gantt = window.gantt;
  const el = ganttRefs[mod.id];
  if (!gantt || !el) return
  const dateCol = mod.displayTimeField || '';
  const rows = moduleData[mod.id] || [];
  const tasks = {
    data: rows.map((row, idx) => {
      const start = dateCol && row[dateCol] ? String(row[dateCol]).substring(0, 10) : '';
      return {
        id: row.id || idx + 1,
        text: getTitle(row, mod) || '(无标题)',
        start_date: start || undefined,
        duration: 1,
        progress: 0
      }
    }).filter(t => t.start_date)
  };
  // dhtmlx-gantt 为全局单例，切换页签时按当前容器重绑
  try { gantt.clearAll(); } catch (e) {}
  gantt.i18n.setLocale('cn');
  gantt.config.columns = [
    { name: 'text', label: '名称', tree: true, width: '*' },
    { name: 'start_date', label: '开始', align: 'center', width: 90 },
    { name: 'duration', label: '天', align: 'center', width: 44 }
  ];
  ganttClickMod = mod;
  ganttClickRows = rows;
  if (!ganttClickBound) {
    gantt.attachEvent('onTaskClick', (id) => {
      const row = ganttClickRows.find(r => String(r.id) === String(id));
      if (row && ganttClickMod) openForm(ganttClickMod, row);
      return true
    });
    ganttClickBound = true;
  }
  gantt.init(el);
  gantt.parse(tasks);
  ganttInited[mod.id] = true;
}

function cardBodyFields(mod) {
  const fields = mod.listFields || [];
  if (!fields.length) return []
  return fields.slice(1)
}
function openForm(mod, row) {
  if (!mod?.formPath || !row?.id) return
  formTitle.value = (mod.moduleName || '详情');
  formPath.value = mod.formPath;
  formMode.value = 'view';
  formId.value = row.id;
  formOpen.value = true;
}
function handleFormSuccess() {
  formOpen.value = false;
  const tab = rightTab.value;
  const mod = mainModels.find(m => ('m_' + m.id) === tab);
  if (mod) loadModule(mod, modulePage[mod.id] || 1);
}
async function ensureFieldOptions(tableName, field) {
  if (!isSelectField(field) || !field?.columnName) return
  const key = optionsKey(tableName, field.columnName);
  if (Object.prototype.hasOwnProperty.call(fieldOptions, key)) return
  const optionType = String(field.optionType || '').trim().toLowerCase();
  if (optionType === 'text') {
    fieldOptions[key] = parseTextOptions(field.options || '');
    return
  }
  try {
    const data = await metadataStore.getCategoryTree(String(tableName || '') + '_' + field.columnName, appId.value);
    const ct = field.componentType || '';
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes(ct)) {
      // 仅当根节点确有子级时取 children；空数组不能当真（否则会丢掉同级多个分类）
      const children = (data && data.length > 0) ? data[0].children : null;
      fieldOptions[key] = (Array.isArray(children) && children.length > 0) ? children : (data || []);
    } else {
      fieldOptions[key] = data || [];
    }
  } catch (e) {
    fieldOptions[key] = [];
  }
}
async function loadFieldOptions() {
  for (const mod of mainModels) {
    for (const f of (mod.listFields || [])) {
      await ensureFieldOptions(mod.tableName, f);
    }
  }
  for (const s of (statsConfig || [])) {
    if (s.statType === 'number' || !s.columnName) continue
    await ensureFieldOptions(s.tableName, {
      columnName: s.columnName,
      // 无组件类型时按 cascader 拉完整分类树，便于 ID→文本
      componentType: s.componentType || 'cascader',
      optionType: s.optionType,
      options: s.options
    });
  }
}
function resolveChartName(meta, rawName) {
  if (rawName === null || rawName === undefined || rawName === '') return ''
  if (meta.statType === 'number') return String(rawName)
  const opts = fieldOptions[optionsKey(meta.tableName, meta.columnName)] || [];
  if (!opts.length) return String(rawName)
  const label = getLabel(opts, rawName);
  if (label === null || label === undefined || label === '') return String(rawName)
  return String(label)
}
/** 图表分类轴：取选项第一层（与选择器可见分类一致） */
function listChartCategories(options) {
  let list = options || [];
  // 仅一个根节点且含 children 时，分类取子级（否则整棵树会被当成 1 个分类）
  if (list.length === 1 && Array.isArray(list[0]?.children) && list[0].children.length > 0) {
    list = list[0].children;
  }
  return list.map(n => {
    if (!n || typeof n !== 'object') return null
    const id = n.id ?? n.value;
    if (id === undefined || id === null || id === '') return null
    return { id: String(id), label: n.name || n.label || String(id) }
  }).filter(Boolean)
}
/** 将数据值归并到第一层分类（叶子值向上归属到所属一级分类） */
function resolveTopCategoryId(options, valueId) {
  let list = options || [];
  if (list.length === 1 && Array.isArray(list[0]?.children) && list[0].children.length > 0) {
    list = list[0].children;
  }
  const target = String(valueId);
  for (const top of list) {
    if (!top || typeof top !== 'object') continue
    const topId = String(top.id ?? top.value ?? '');
    if (topId && topId === target) return topId
    const stack = Array.isArray(top.children) ? [...top.children] : [];
    while (stack.length) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value ?? '') === target) return topId
      if (Array.isArray(node.children) && node.children.length) {
        stack.push(...node.children);
      }
    }
  }
  return target
}
/**
 * 分类统计：按选择类字段的「各个分类」出图。
 * 以选项全集为 X 轴；SQL 分组结果写入对应计数，无数据为 0。
 */
function buildCategoryChartSeries(meta, rows) {
  const opts = fieldOptions[optionsKey(meta.tableName, meta.columnName)] || [];
  const categories = listChartCategories(opts);
  const countMap = {};
  for (const r of (rows || [])) {
    const raw = r.name ?? r.NAME;
    if (raw === null || raw === undefined || raw === '') continue
    const key = categories.length ? resolveTopCategoryId(opts, raw) : String(raw);
    countMap[key] = (countMap[key] || 0) + Number(r.value ?? r.VALUE ?? 0);
  }
  if (categories.length) {
    return categories.map(c => ({
      name: c.label,
      value: countMap[c.id] || 0
    }))
  }
  return (rows || []).map(r => ({
    name: resolveChartName(meta, r.name ?? r.NAME ?? ''),
    value: Number(r.value ?? r.VALUE ?? 0)
  }))
}
async function ds(code, params) {
  const res = await request({ url: '/api/lc/data-service/' + code, method: 'post', data: {} });
  if (res && res.code === 200) {
    const data = res.data;
    if (Array.isArray(data)) return data
    if (data && Array.isArray(data.rows)) return data.rows
    if (Array.isArray(res.rows)) return res.rows
    return data ? [data] : []
  }
  return []
}
async function dsList(code, params) {
  const res = await request({ url: '/api/lc/data-service/' + code, method: 'post', data: params || {} });
  let rows = [], total = 0;
  if (res && res.code === 200) {
    const data = res.data;
    if (Array.isArray(data)) { rows = data; total = data.length; }
    else if (data && Array.isArray(data.rows)) { rows = data.rows; total = Number(data.total || 0); }
    else if (Array.isArray(res.rows)) { rows = res.rows; total = Number(res.total || 0); }
  }
  return { rows, total }
}
async function loadMessages() {
  try {
    const res = await request({ url: '/system/message/inbox', method: 'get', params: { pageNum: 1, pageSize: 10, readStatus: '0' } });
    messageList.value = (res && (res.rows || (res.data && res.data.rows))) || [];
  } catch (e) { messageList.value = []; }
}
async function loadNotices() {
  try {
    const res = await request({ url: '/system/notice/list', method: 'get', params: { pageNum: 1, pageSize: 10 } });
    noticeList.value = (res && res.rows) || [];
  } catch (e) { noticeList.value = []; }
}
function openMessage(m) {
  if (!m || !m.id) return
  go('/system/messageCenter?id=' + m.id);
}
function openNotice(n) {
  const id = n.noticeId || n.id;
  if (!id) return
  go('/system/notice?id=' + id);
}
async function loadIndicators() {
  const cards = [];
  for (const s of (statsConfig || []).slice(0, 4)) {
    let value = 0;
    try {
      const rows = await ds(s.indicatorCode);
      if (rows && rows[0]) value = Number(rows[0].value ?? rows[0].VALUE ?? 0);
    } catch (e) {}
    cards.push({ key: s.indicatorCode, name: s.name, value });
  }
  indicatorCards.value = cards;
}
async function loadModule(mod, pageNum) {
  const page = pageNum || 1;
  modulePage[mod.id] = page;
  const { rows, total } = await dsList(mod.serviceCode, { pageNum: page, pageSize: 6 });
  moduleData[mod.id] = rows;
  moduleTotal[mod.id] = total;
  if (displayTypeOf(mod) === 'gantt') {
    await nextTick();
    renderGantt(mod);
  }
}
function onModulePage(mod, p) { loadModule(mod, p); }
function syncActiveModuleDisplay() {
  const mod = mainModels.find(m => ('m_' + m.id) === rightTab.value);
  if (mod && displayTypeOf(mod) === 'gantt') {
    nextTick(() => renderGantt(mod));
  }
}
async function loadCharts() {
  await nextTick();
  for (let i = 0; i < chartMeta.length; i++) {
    const meta = chartMeta[i];
    const el = chartRefs[i];
    if (!el) continue
    if (meta.statType !== 'number' && meta.columnName) {
      await ensureFieldOptions(meta.tableName, {
        columnName: meta.columnName,
        componentType: meta.componentType || 'cascader',
        optionType: meta.optionType,
        options: meta.options
      });
    }
    let rows = [];
    try { rows = await ds(meta.code); } catch (e) {}
    let series;
    if (meta.statType === 'number') {
      series = (rows || []).map(r => ({
        name: String(r.name ?? r.NAME ?? ''),
        value: Number(r.value ?? r.VALUE ?? 0)
      }));
    } else {
      series = buildCategoryChartSeries(meta, rows);
    }
    const names = series.map(s => s.name);
    const values = series.map(s => s.value);
    if (chartInstances[i]) chartInstances[i].dispose();
    const chart = echarts.init(el);
    chartInstances[i] = chart;
    if (meta.type === 'pie') {
      chart.setOption({
        tooltip: { trigger: 'item' },
        series: [{ type: 'pie', radius: '60%', data: series }]
      });
    } else {
      chart.setOption({
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: names, axisLabel: { interval: 0, rotate: names.length > 4 ? 20 : 0 } },
        yAxis: { type: 'value' },
        series: [{ type: meta.type === 'line' ? 'line' : 'bar', data: values }]
      });
    }
  }
}
watch(rightTab, (v) => {
  if (v === 'stats' && !statsLoaded) { statsLoaded = true; loadCharts(); }
  else syncActiveModuleDisplay();
});
onMounted(async () => {
  await loadFieldOptions();
  await Promise.all([loadMessages(), loadNotices(), loadIndicators()]);
  for (const mod of mainModels) { await loadModule(mod, 1); }
  syncActiveModuleDisplay();
});
onBeforeUnmount(() => { chartInstances.forEach(c => c && c.dispose()); });

return (_ctx, _cache) => {
  const _component_svg_icon = resolveComponent("svg-icon");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_image = resolveComponent("el-image");
  const _component_ArrowRight = resolveComponent("ArrowRight");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_collapse_item = resolveComponent("el-collapse-item");
  const _component_el_collapse = resolveComponent("el-collapse");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_FullCalendar = resolveComponent("FullCalendar");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[5] || (_cache[5] = createElementVNode("div", { class: "panel-title" }, "快捷菜单", -1)),
        createElementVNode("div", {
          class: normalizeClass(["quick-grid", 'cols-' + quickCols.value])
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(quickMenus), (entry, idx) => {
            return (openBlock(), createElementBlock("div", {
              key: entry.id,
              class: "quick-item",
              style: normalizeStyle(quickItemStyle(idx)),
              onClick: $event => (go(entry.path))
            }, [
              createElementVNode("span", {
                class: "quick-icon-wrap",
                style: normalizeStyle(quickIconStyle(idx))
              }, [
                createVNode(_component_svg_icon, {
                  "icon-class": entry.icon && entry.icon !== '#' ? entry.icon : 'list',
                  class: "quick-icon"
                }, null, 8, ["icon-class"])
              ], 4),
              createElementVNode("span", _hoisted_5, toDisplayString(entry.label), 1)
            ], 12, _hoisted_4))
          }), 128))
        ], 2)
      ]),
      createVNode(_component_el_tabs, {
        modelValue: leftTab.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((leftTab).value = $event)),
        class: "left-tabs"
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: "消息提醒",
            name: "message"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_6, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(messageList.value, (m) => {
                  return (openBlock(), createElementBlock("div", {
                    key: m.id,
                    class: "msg-item",
                    onClick: $event => (openMessage(m))
                  }, [
                    createElementVNode("div", _hoisted_8, toDisplayString(m.subject || m.title || ''), 1),
                    createElementVNode("div", _hoisted_9, [
                      createElementVNode("span", _hoisted_10, toDisplayString(m.sender_name || m.createBy || ''), 1),
                      createElementVNode("span", _hoisted_11, toDisplayString(m.create_time || m.createTime || ''), 1)
                    ]),
                    createElementVNode("div", _hoisted_12, toDisplayString(m.summary || m.content || ''), 1)
                  ], 8, _hoisted_7))
                }), 128)),
                (!messageList.value.length)
                  ? (openBlock(), createBlock(_component_el_empty, {
                      key: 0,
                      description: "暂无消息",
                      "image-size": 60
                    }))
                  : createCommentVNode("", true)
              ])
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, {
            label: "通知公告",
            name: "notice"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_13, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(noticeList.value, (n) => {
                  return (openBlock(), createElementBlock("div", {
                    key: n.noticeId || n.id,
                    class: "notice-item",
                    onClick: $event => (openNotice(n))
                  }, [
                    createElementVNode("div", _hoisted_15, toDisplayString(n.noticeTitle || n.title || ''), 1),
                    createElementVNode("div", _hoisted_16, [
                      createElementVNode("span", _hoisted_17, toDisplayString(n.createBy || ''), 1),
                      createElementVNode("span", _hoisted_18, toDisplayString(n.createTime || ''), 1)
                    ])
                  ], 8, _hoisted_14))
                }), 128)),
                (!noticeList.value.length)
                  ? (openBlock(), createBlock(_component_el_empty, {
                      key: 0,
                      description: "暂无公告",
                      "image-size": 60
                    }))
                  : createCommentVNode("", true)
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    createElementVNode("div", _hoisted_19, [
      createElementVNode("div", _hoisted_20, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(indicatorCards.value, (card, idx) => {
          return (openBlock(), createElementBlock("div", {
            key: card.key,
            class: "indicator-card",
            style: normalizeStyle(indicatorCardStyle(idx))
          }, [
            createElementVNode("div", _hoisted_21, toDisplayString(card.value), 1),
            createElementVNode("div", _hoisted_22, toDisplayString(card.name), 1)
          ], 4))
        }), 128))
      ]),
      createVNode(_component_el_tabs, {
        modelValue: rightTab.value,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((rightTab).value = $event)),
        class: "right-tabs"
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(mainModels), (mod) => {
            return (openBlock(), createBlock(_component_el_tab_pane, {
              key: mod.id,
              label: mod.moduleName,
              name: 'm_' + mod.id
            }, {
              default: withCtx(() => [
                (displayTypeOf(mod) === 'table')
                  ? (openBlock(), createBlock(_component_el_table, {
                      key: 0,
                      data: moduleData[mod.id] || [],
                      stripe: "",
                      style: {"width":"100%"},
                      onRowClick: (row) => openForm(mod, row)
                    }, {
                      empty: withCtx(() => [
                        createVNode(_component_el_empty, { description: "暂无数据" })
                      ]),
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList((mod.listFields || []), (f) => {
                          return (openBlock(), createBlock(_component_el_table_column, {
                            key: f.columnName,
                            label: f.columnComment || f.columnName,
                            prop: f.columnName,
                            "min-width": "120",
                            "show-overflow-tooltip": ""
                          }, {
                            default: withCtx(({ row }) => [
                              createElementVNode("span", null, toDisplayString(formatFieldValue(row, f, mod.tableName)), 1)
                            ]),
                            _: 2
                          }, 1032, ["label", "prop"]))
                        }), 128))
                      ]),
                      _: 2
                    }, 1032, ["data", "onRowClick"]))
                  : (displayTypeOf(mod) === 'image-text')
                    ? (openBlock(), createElementBlock("div", _hoisted_23, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList((moduleData[mod.id] || []), (row) => {
                          return (openBlock(), createElementBlock("div", {
                            key: row.id,
                            class: "image-text-card",
                            onClick: $event => (openForm(mod, row))
                          }, [
                            createElementVNode("div", _hoisted_25, [
                              createElementVNode("div", _hoisted_26, [
                                (getImages(row, mod).length)
                                  ? (openBlock(), createBlock(_component_el_image, {
                                      key: 0,
                                      src: getImages(row, mod)[0],
                                      fit: "cover",
                                      class: "image-text-thumb-img",
                                      lazy: ""
                                    }, {
                                      error: withCtx(() => [
                                        createElementVNode("div", {
                                          class: "image-text-thumb-ph",
                                          style: normalizeStyle({ background: thumbGradient(row, mod) })
                                        }, [
                                          createElementVNode("i", {
                                            class: normalizeClass([thumbIcon(row, mod), "image-text-thumb-ph-icon"])
                                          }, null, 2)
                                        ], 4)
                                      ]),
                                      _: 2
                                    }, 1032, ["src"]))
                                  : (openBlock(), createElementBlock("div", {
                                      key: 1,
                                      class: "image-text-thumb-ph",
                                      style: normalizeStyle({ background: thumbGradient(row, mod) })
                                    }, [
                                      createElementVNode("i", {
                                        class: normalizeClass([thumbIcon(row, mod), "image-text-thumb-ph-icon"])
                                      }, null, 2)
                                    ], 4))
                              ]),
                              createElementVNode("div", _hoisted_27, [
                                createElementVNode("div", _hoisted_28, [
                                  createElementVNode("div", _hoisted_29, toDisplayString(getTitle(row, mod)), 1),
                                  _cache[6] || (_cache[6] = createElementVNode("i", { class: "fa-solid fa-angle-right image-text-title-arrow" }, null, -1))
                                ]),
                                createElementVNode("div", _hoisted_30, toDisplayString(getContent(row, mod)), 1)
                              ])
                            ]),
                            _cache[7] || (_cache[7] = createElementVNode("div", { class: "image-text-divider" }, null, -1))
                          ], 8, _hoisted_24))
                        }), 128)),
                        (!(moduleData[mod.id] || []).length)
                          ? (openBlock(), createBlock(_component_el_empty, {
                              key: 0,
                              description: "暂无数据"
                            }))
                          : createCommentVNode("", true)
                      ]))
                    : (displayTypeOf(mod) === 'text-only')
                      ? (openBlock(), createElementBlock("div", _hoisted_31, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList((moduleData[mod.id] || []), (row) => {
                            return (openBlock(), createElementBlock("div", {
                              key: row.id,
                              class: "text-only-item",
                              onClick: $event => (openForm(mod, row))
                            }, [
                              createElementVNode("div", _hoisted_33, [
                                createElementVNode("div", _hoisted_34, toDisplayString(getTitle(row, mod)), 1),
                                createElementVNode("div", _hoisted_35, toDisplayString(getContent(row, mod)), 1)
                              ]),
                              createVNode(_component_el_icon, { class: "text-only-arrow" }, {
                                default: withCtx(() => [
                                  createVNode(_component_ArrowRight)
                                ]),
                                _: 1
                              })
                            ], 8, _hoisted_32))
                          }), 128)),
                          (!(moduleData[mod.id] || []).length)
                            ? (openBlock(), createBlock(_component_el_empty, {
                                key: 0,
                                description: "暂无数据"
                              }))
                            : createCommentVNode("", true)
                        ]))
                      : (displayTypeOf(mod) === 'gallery')
                        ? (openBlock(), createElementBlock("div", _hoisted_36, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList((moduleData[mod.id] || []), (row) => {
                              return (openBlock(), createElementBlock("div", {
                                key: row.id,
                                class: "gallery-item",
                                onClick: $event => (openForm(mod, row))
                              }, [
                                createElementVNode("div", _hoisted_38, [
                                  (getImages(row, mod).length)
                                    ? (openBlock(), createBlock(_component_el_image, {
                                        key: 0,
                                        src: getImages(row, mod)[0],
                                        fit: "cover",
                                        class: "gallery-cover-img",
                                        lazy: ""
                                      }, {
                                        error: withCtx(() => [
                                          createElementVNode("div", {
                                            class: "gallery-cover-ph",
                                            style: normalizeStyle({ background: thumbGradient(row, mod) })
                                          }, [
                                            createElementVNode("i", {
                                              class: normalizeClass([thumbIcon(row, mod), "gallery-cover-ph-icon"])
                                            }, null, 2)
                                          ], 4)
                                        ]),
                                        _: 2
                                      }, 1032, ["src"]))
                                    : (openBlock(), createElementBlock("div", {
                                        key: 1,
                                        class: "gallery-cover-ph",
                                        style: normalizeStyle({ background: thumbGradient(row, mod) })
                                      }, [
                                        createElementVNode("i", {
                                          class: normalizeClass([thumbIcon(row, mod), "gallery-cover-ph-icon"])
                                        }, null, 2)
                                      ], 4)),
                                  (getImages(row, mod).length > 1)
                                    ? (openBlock(), createElementBlock("span", _hoisted_39, toDisplayString(getImages(row, mod).length) + "图", 1))
                                    : createCommentVNode("", true)
                                ]),
                                createElementVNode("div", _hoisted_40, [
                                  createElementVNode("div", _hoisted_41, toDisplayString(getTitle(row, mod)), 1),
                                  createElementVNode("div", _hoisted_42, toDisplayString(getContent(row, mod)), 1)
                                ])
                              ], 8, _hoisted_37))
                            }), 128)),
                            (!(moduleData[mod.id] || []).length)
                              ? (openBlock(), createBlock(_component_el_empty, {
                                  key: 0,
                                  description: "暂无数据",
                                  style: {"grid-column":"1/-1"}
                                }))
                              : createCommentVNode("", true)
                          ]))
                        : (displayTypeOf(mod) === 'card')
                          ? (openBlock(), createElementBlock("div", _hoisted_43, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList((moduleData[mod.id] || []), (row) => {
                                return (openBlock(), createElementBlock("div", {
                                  key: row.id,
                                  class: "card-item",
                                  onClick: $event => (openForm(mod, row))
                                }, [
                                  (mod.displayImageField)
                                    ? (openBlock(), createElementBlock("div", _hoisted_45, [
                                        (isVideoField(mod))
                                          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                              (getImages(row, mod).length)
                                                ? (openBlock(), createElementBlock("video", {
                                                    key: 0,
                                                    src: getImages(row, mod)[0],
                                                    muted: "",
                                                    playsinline: "",
                                                    preload: "metadata",
                                                    class: "card-media"
                                                  }, null, 8, _hoisted_46))
                                                : (openBlock(), createElementBlock("div", _hoisted_47, "暂无视频"))
                                            ], 64))
                                          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                              (getImages(row, mod).length)
                                                ? (openBlock(), createBlock(_component_el_image, {
                                                    key: 0,
                                                    src: getImages(row, mod)[0],
                                                    fit: "cover",
                                                    class: "card-media",
                                                    lazy: ""
                                                  }, {
                                                    error: withCtx(() => [...(_cache[8] || (_cache[8] = [
                                                      createElementVNode("div", { class: "card-media-ph" }, "暂无图片", -1)
                                                    ]))]),
                                                    _: 1
                                                  }, 8, ["src"]))
                                                : (openBlock(), createElementBlock("div", _hoisted_48, "暂无图片"))
                                            ], 64))
                                      ]))
                                    : createCommentVNode("", true),
                                  createElementVNode("div", _hoisted_49, [
                                    createElementVNode("div", _hoisted_50, toDisplayString(getTitle(row, mod)), 1),
                                    createElementVNode("div", _hoisted_51, toDisplayString(getContent(row, mod)), 1)
                                  ])
                                ], 8, _hoisted_44))
                              }), 128)),
                              (!(moduleData[mod.id] || []).length)
                                ? (openBlock(), createBlock(_component_el_empty, {
                                    key: 0,
                                    description: "暂无数据",
                                    style: {"grid-column":"1/-1"}
                                  }))
                                : createCommentVNode("", true)
                            ]))
                          : (displayTypeOf(mod) === 'collapse')
                            ? (openBlock(), createElementBlock("div", _hoisted_52, [
                                ((moduleData[mod.id] || []).length)
                                  ? (openBlock(), createBlock(_component_el_collapse, {
                                      key: 0,
                                      accordion: ""
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList((moduleData[mod.id] || []), (row) => {
                                          return (openBlock(), createBlock(_component_el_collapse_item, {
                                            key: row.id,
                                            name: String(row.id)
                                          }, {
                                            title: withCtx(() => [
                                              createElementVNode("div", {
                                                class: "collapse-title",
                                                onClick: withModifiers($event => (openForm(mod, row)), ["stop"])
                                              }, [
                                                (mod.displayImageField)
                                                  ? (openBlock(), createElementBlock("div", _hoisted_54, [
                                                      (isVideoField(mod) && getImages(row, mod).length)
                                                        ? (openBlock(), createElementBlock("video", {
                                                            key: 0,
                                                            src: getImages(row, mod)[0],
                                                            muted: "",
                                                            playsinline: "",
                                                            preload: "metadata"
                                                          }, null, 8, _hoisted_55))
                                                        : (!isVideoField(mod) && getImages(row, mod).length)
                                                          ? (openBlock(), createBlock(_component_el_image, {
                                                              key: 1,
                                                              src: getImages(row, mod)[0],
                                                              fit: "cover",
                                                              lazy: ""
                                                            }, null, 8, ["src"]))
                                                          : (openBlock(), createElementBlock("div", _hoisted_56, "无"))
                                                    ]))
                                                  : createCommentVNode("", true),
                                                createElementVNode("div", _hoisted_57, [
                                                  createElementVNode("div", _hoisted_58, toDisplayString(getTitle(row, mod)), 1),
                                                  createElementVNode("div", _hoisted_59, toDisplayString(getContent(row, mod)), 1)
                                                ])
                                              ], 8, _hoisted_53)
                                            ]),
                                            default: withCtx(() => [
                                              createElementVNode("div", _hoisted_60, [
                                                (openBlock(true), createElementBlock(Fragment, null, renderList((mod.listFields || []), (f) => {
                                                  return (openBlock(), createElementBlock("div", {
                                                    key: f.columnName,
                                                    class: "collapse-field"
                                                  }, [
                                                    createElementVNode("span", _hoisted_61, toDisplayString(f.columnComment || f.columnName) + "：", 1),
                                                    createElementVNode("span", null, toDisplayString(formatFieldValue(row, f, mod.tableName)), 1)
                                                  ]))
                                                }), 128))
                                              ])
                                            ]),
                                            _: 2
                                          }, 1032, ["name"]))
                                        }), 128))
                                      ]),
                                      _: 2
                                    }, 1024))
                                  : (openBlock(), createBlock(_component_el_empty, {
                                      key: 1,
                                      description: "暂无数据"
                                    }))
                              ]))
                            : (displayTypeOf(mod) === 'timeline')
                              ? (openBlock(), createElementBlock("div", _hoisted_62, [
                                  ((moduleData[mod.id] || []).length)
                                    ? (openBlock(), createBlock(_component_el_timeline, { key: 0 }, {
                                        default: withCtx(() => [
                                          (openBlock(true), createElementBlock(Fragment, null, renderList((moduleData[mod.id] || []), (row) => {
                                            return (openBlock(), createBlock(_component_el_timeline_item, {
                                              key: row.id,
                                              timestamp: getDate(row, mod),
                                              placement: "top"
                                            }, {
                                              default: withCtx(() => [
                                                createElementVNode("div", {
                                                  class: "timeline-row",
                                                  onClick: $event => (openForm(mod, row))
                                                }, [
                                                  (imageFieldOf(mod))
                                                    ? (openBlock(), createElementBlock("div", _hoisted_64, [
                                                        (getImages(row, mod).length)
                                                          ? (openBlock(), createBlock(_component_el_image, {
                                                              key: 0,
                                                              src: getImages(row, mod)[0],
                                                              fit: "cover",
                                                              lazy: ""
                                                            }, null, 8, ["src"]))
                                                          : (openBlock(), createElementBlock("div", _hoisted_65, "暂无"))
                                                      ]))
                                                    : createCommentVNode("", true),
                                                  createElementVNode("div", _hoisted_66, [
                                                    createElementVNode("div", _hoisted_67, toDisplayString(getTitle(row, mod)), 1),
                                                    createElementVNode("div", _hoisted_68, toDisplayString(getContent(row, mod)), 1)
                                                  ])
                                                ], 8, _hoisted_63)
                                              ]),
                                              _: 2
                                            }, 1032, ["timestamp"]))
                                          }), 128))
                                        ]),
                                        _: 2
                                      }, 1024))
                                    : (openBlock(), createBlock(_component_el_empty, {
                                        key: 1,
                                        description: "暂无数据"
                                      }))
                                ]))
                              : (displayTypeOf(mod) === 'calendar')
                                ? (openBlock(), createElementBlock("div", _hoisted_69, [
                                    ((moduleData[mod.id] || []).length)
                                      ? (openBlock(), createBlock(_component_FullCalendar, {
                                          options: calendarOptionsFor(mod),
                                          key: 'fc-' + mod.id + '-' + (moduleData[mod.id] || []).length
                                        }, null, 8, ["options"]))
                                      : (openBlock(), createBlock(_component_el_empty, {
                                          key: 1,
                                          description: "暂无数据"
                                        }))
                                  ]))
                                : (displayTypeOf(mod) === 'gantt')
                                  ? (openBlock(), createElementBlock("div", _hoisted_70, [
                                      ((moduleData[mod.id] || []).length)
                                        ? (openBlock(), createElementBlock("div", {
                                            key: 0,
                                            ref_for: true,
                                            ref: (el) => setGanttRef(mod.id, el),
                                            class: "gantt-box"
                                          }, null, 512))
                                        : (openBlock(), createBlock(_component_el_empty, {
                                            key: 1,
                                            description: "暂无数据"
                                          }))
                                    ]))
                                  : (openBlock(), createElementBlock("div", _hoisted_71, [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList((moduleData[mod.id] || []), (row) => {
                                        return (openBlock(), createElementBlock("div", {
                                          key: row.id,
                                          class: "info-card",
                                          onClick: $event => (openForm(mod, row))
                                        }, [
                                          createElementVNode("div", _hoisted_73, toDisplayString(getTitle(row, mod)), 1),
                                          (openBlock(true), createElementBlock(Fragment, null, renderList(cardBodyFields(mod), (f) => {
                                            return (openBlock(), createElementBlock("div", {
                                              key: f.columnName,
                                              class: "card-row"
                                            }, [
                                              createElementVNode("span", _hoisted_74, toDisplayString(f.columnComment || f.columnName) + "：", 1),
                                              createElementVNode("span", null, toDisplayString(formatFieldValue(row, f, mod.tableName)), 1)
                                            ]))
                                          }), 128))
                                        ], 8, _hoisted_72))
                                      }), 128)),
                                      (!(moduleData[mod.id] || []).length)
                                        ? (openBlock(), createBlock(_component_el_empty, {
                                            key: 0,
                                            description: "暂无数据"
                                          }))
                                        : createCommentVNode("", true)
                                    ])),
                ((moduleTotal[mod.id] || 0) > 6)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 10,
                      layout: "prev, pager, next, total",
                      total: moduleTotal[mod.id] || 0,
                      "page-size": 6,
                      "current-page": modulePage[mod.id] || 1,
                      onCurrentChange: (p) => onModulePage(mod, p)
                    }, null, 8, ["total", "current-page", "onCurrentChange"]))
                  : createCommentVNode("", true)
              ]),
              _: 2
            }, 1032, ["label", "name"]))
          }), 128)),
          createVNode(_component_el_tab_pane, {
            label: "统计分析",
            name: "stats"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_75, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(chartMeta), (c, idx) => {
                  return (openBlock(), createElementBlock("div", {
                    key: c.code,
                    class: "chart-item"
                  }, [
                    createElementVNode("div", _hoisted_76, toDisplayString(c.title), 1),
                    createElementVNode("div", {
                      ref_for: true,
                      ref: (el) => setChartRef(el, idx),
                      class: "chart-box"
                    }, null, 512)
                  ]))
                }), 128)),
                (!unref(chartMeta).length)
                  ? (openBlock(), createBlock(_component_el_empty, {
                      key: 0,
                      description: "暂无统计配置"
                    }))
                  : createCommentVNode("", true)
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "rwp-form-dialog",
      "show-close": false,
      onClose: _cache[4] || (_cache[4] = $event => (formOpen.value = false))
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: _cache[2] || (_cache[2] = (m) => formMode.value = m)
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-ca8102de"]]);

export { Page, Page as default };
